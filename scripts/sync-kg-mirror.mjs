#!/usr/bin/env node
/**
 * Spiegelt freigegebene KG-Daten nach data/kg-mirror/ (KG.KON-000016).
 *
 * Wird von einem Menschen lokal ausgeführt – kein Workflow, kein Secret im Repo:
 *   KG_TOKEN=<eigenes Token mit Leserecht> node scripts/sync-kg-mirror.mjs
 *   node scripts/sync-kg-mirror.mjs --source ../kueper-knowledge-graph   (liest den Stand HEAD)
 *
 * Dieses Repository ist öffentlich. Gespiegelt wird deshalb nur die Auswahl unten, mit
 * ausdrücklich genannten Feldern. Rechtstexte ohne eindeutige Freigabe werden zurückgehalten
 * und nur im Manifest vermerkt. Danach: Diff prüfen, committen, deployen.
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = 'thomaspeterkueper/kueper-knowledge-graph';
const BRANCH = 'main';
const TARGET = resolve(dirname(fileURLToPath(import.meta.url)), '../data/kg-mirror');
const LEGAL_TEXTS = {
  'DOC:KUE:LEGAL-PRIVACY-DE': 'registry/legal/datenschutz.de.md',
  'DOC:KUE:LEGAL-TERMS-DE': 'registry/legal/terms.de.md',
};

const pick = (obj, keys) => Object.fromEntries(keys.filter((k) => obj[k] !== undefined).map((k) => [k, obj[k]]));
const required = (value, message) => {
  if (!value || (Array.isArray(value) && !value.length)) throw new Error(message);
  return value;
};
const HEAD_FIELDS = ['schema', 'id', 'name', 'version', 'status', 'updated'];

/** JSON-Quellen: je Datei genau die Datensätze und Felder, die lib/kg.ts liest. */
const EXTRACTS = {
  'registry/legal/impressum-master.json': (d) => {
    if (d.status !== 'canonical') throw new Error(`Impressum hat Status "${d.status}" statt "canonical"`);
    return { ...pick(d, HEAD_FIELDS), responsible: pick(d.responsible, ['name', 'address', 'email']) };
  },
  'exports/knowledge-domains-0.1.json': (d) => ({
    ...pick(d, HEAD_FIELDS),
    records: {
      knowledge_domains: required(
        (Array.isArray(d.records) ? d.records : d.records?.knowledge_domains ?? d.knowledge_domains ?? [])
          .filter((r) => r.code === 'KON')
          .map((r) => pick(r, ['id', 'type', 'code', 'level', 'title', 'description', 'parent'])),
        'Keine KON-Domänen gefunden',
      ),
    },
  }),
  'exports/kxf-0.6.json': (d) => ({
    ...pick(d, HEAD_FIELDS),
    records: {
      entities: required(
        (d.records?.entities ?? [])
          .filter((r) => r.type === 'Concept' && r.domain === 'KON' && /^canonical/.test(r.status ?? ''))
          .map((r) => pick(r, ['id', 'type', 'domain', 'name', 'status', 'epistemicStatus'])),
        'Keine KON-Begriffe gefunden',
      ),
    },
  }),
  'exports/document-references-0.1.json': (d) => ({
    ...pick(d, HEAD_FIELDS),
    records: [
      ...Object.entries(LEGAL_TEXTS).map(([id, path]) => {
        const r = required((d.records ?? []).find((x) => x.id === id), `DocumentReference ${id} fehlt`);
        if (r.sourceRepository !== REPO || r.sourcePath !== path) {
          throw new Error(`${id} zeigt auf ${r.sourceRepository}/${r.sourcePath}; Auswahl im Skript prüfen`);
        }
        return pick(r, ['id', 'type', 'title', 'language', 'status', 'sourceRepository', 'sourcePath']);
      }),
      // Kanonische Dokumente der KON-Domäne (KG.KON-000012); Entwürfe bleiben privat.
      ...(d.records ?? [])
        .filter((r) => !LEGAL_TEXTS[r.id] && r.status === 'canonical'
          && (r.relatedKnowledgeDomains ?? []).some((id) => id.startsWith('KD:KON:')))
        .map((r) => pick(r, ['id', 'type', 'system', 'title', 'language', 'status', 'sourceRepository', 'sourcePath', 'relatedKnowledgeDomains'])),
    ],
  }),
};

/** Grund, warum ein Rechtstext nicht veröffentlicht werden darf, sonst null. Im Zweifel zurückhalten. */
function withheldReason(text) {
  const status = text.match(/\*\*Status:\*\*\s*`([^`]+)`/i)?.[1];
  if (!['canonical', 'released'].includes(status)) return `Status im Text: ${status ?? 'fehlt'}`;
  if (/nicht juristisch freigegeben|kein geprüfter Rechtstext|vor (der )?(Freigabe|Veröffentlichung)/i.test(text)) {
    return 'Text enthält noch Entwurfs- oder Prüfvermerke';
  }
  return null;
}

async function openSource() {
  const i = process.argv.indexOf('--source');
  if (i > -1) {
    const dir = resolve(required(process.argv[i + 1], '--source braucht einen Pfad'));
    const git = (...args) => execFileSync('git', ['-C', dir, ...args], { encoding: 'utf8' });
    const commit = git('rev-parse', 'HEAD').trim();
    return { commit, read: async (path) => git('show', `${commit}:${path}`) };
  }
  const token = required(process.env.KG_TOKEN, 'KG_TOKEN fehlt (oder --source <KG-Checkout> verwenden)');
  const api = async (path, accept) => {
    const res = await fetch(`https://api.github.com/repos/${REPO}/${path}`, {
      headers: { Authorization: `Bearer ${token}`, Accept: accept },
    });
    if (!res.ok) throw new Error(`GitHub ${res.status} für ${path}`);
    return res.text();
  };
  const commit = (await api(`commits/${BRANCH}`, 'application/vnd.github.sha')).trim();
  return { commit, read: (path) => api(`contents/${path}?ref=${commit}`, 'application/vnd.github.raw') };
}

const source = await openSource();
const output = new Map();
const files = [];
const withheld = [];

for (const [path, extract] of Object.entries(EXTRACTS)) {
  output.set(path, `${JSON.stringify(extract(JSON.parse(await source.read(path))), null, 2)}\n`);
  files.push({ path, sourcePath: path, mode: 'extract' });
}
for (const [id, path] of Object.entries(LEGAL_TEXTS)) {
  const text = await source.read(path);
  const reason = withheldReason(text);
  if (reason) {
    withheld.push({ id, sourcePath: path, reason });
  } else {
    output.set(path, text);
    files.push({ path, sourcePath: path, mode: 'copy' });
  }
}

const manifest = {
  schema: 'CONTRACOMOLOGY-KG-MIRROR-0.1',
  notice: 'Generiert durch scripts/sync-kg-mirror.mjs – nicht von Hand ändern. Maßgeblich bleibt der Knowledge Graph.',
  sourceRepository: REPO,
  sourceCommit: source.commit,
  mirroredAt: new Date().toISOString().slice(0, 10),
  files,
  withheld,
};
output.set('MANIFEST.json', `${JSON.stringify(manifest, null, 2)}\n`);

// Erst schreiben, wenn alles gelesen und geprüft ist; veraltete Dateien verschwinden mit.
rmSync(TARGET, { recursive: true, force: true });
for (const [path, content] of output) {
  mkdirSync(dirname(join(TARGET, path)), { recursive: true });
  writeFileSync(join(TARGET, path), content);
}
console.log(`KG ${source.commit.slice(0, 7)}: ${files.length} Dateien gespiegelt.`);
for (const w of withheld) console.warn(`Zurückgehalten: ${w.sourcePath} – ${w.reason}`);
