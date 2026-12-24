import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

const KG_REPO = 'thomaspeterkueper/kueper-knowledge-graph';
/** Öffentlicher Auszug aus dem privaten KG; Pflege über scripts/sync-kg-mirror.mjs. */
const KG_MIRROR = join(process.cwd(), 'data', 'kg-mirror');

export const CONTRACOMOLOGY_DOMAIN = 'KON';
export const CONTRACOMOLOGY_SYSTEM = 'SYS:KUEPER:contracomology';
export const LEGAL_DOCUMENT_REFS = {
  imprint: 'DOC:KUE:LEGAL-IMPRINT-DE',
  privacy: 'DOC:KUE:LEGAL-PRIVACY-DE',
  terms: 'DOC:KUE:LEGAL-TERMS-DE',
} as const;

export type LegalKind = keyof typeof LEGAL_DOCUMENT_REFS;
type Json = Record<string, unknown>;

async function readMirror(path: string): Promise<string> {
  try {
    return await readFile(join(KG_MIRROR, path), 'utf8');
  } catch (cause) {
    throw new Error(`KG mirror file data/kg-mirror/${path} is unavailable; run scripts/sync-kg-mirror.mjs`, { cause });
  }
}

async function readMirrorJson<T = Json>(path: string): Promise<T> {
  return JSON.parse(await readMirror(path)) as T;
}

async function kg<T = Json>(file: string): Promise<T> {
  return readMirrorJson<T>(`exports/${file}`);
}

function records(obj: Json | null, key: string): Json[] {
  const r = (obj?.records as Json) ?? obj;
  const v = (r as Json)?.[key];
  return Array.isArray(v) ? (v as Json[]) : [];
}

export type KnowledgeDomain = {
  id: string;
  code: string;
  level: string;
  title: string;
  description?: string;
  parent?: string | null;
};

export type Concept = { id: string; name: string; domain?: string; layer?: string };
export type DocumentRef = {
  id: string;
  title?: string;
  system?: string;
  repo?: string;
  path?: string;
  status?: string;
};

export async function getContracomologyDomains(): Promise<KnowledgeDomain[]> {
  const data = await kg('knowledge-domains-0.1.json');
  return records(data, 'knowledge_domains')
    .filter((d) => d.code === CONTRACOMOLOGY_DOMAIN || String(d.id ?? '').startsWith('KD:KON:'))
    .map((d) => ({
      id: String(d.id),
      code: String(d.code ?? CONTRACOMOLOGY_DOMAIN),
      level: String(d.level ?? ''),
      title: String(d.title ?? ''),
      description: d.description ? String(d.description) : undefined,
      parent: (d.parent as string | null) ?? null,
    }));
}

export async function getContracomologyConcepts(): Promise<Concept[]> {
  const data = await kg('kxf-0.6.json');
  return records(data, 'entities')
    .filter((e) => e.type === 'Concept' && (e.domain === CONTRACOMOLOGY_DOMAIN || e.domaene === CONTRACOMOLOGY_DOMAIN))
    .map((e) => ({
      id: String(e.id ?? e.entity_id),
      name: String(e.name ?? ''),
      domain: e.domain || e.domaene ? String(e.domain ?? e.domaene) : undefined,
      layer: e.layer ? String(e.layer) : undefined,
    }));
}

/**
 * Dokumente der KON-Domäne: allein über `relatedKnowledgeDomains` der KG-DocumentReferences,
 * nie über ID- oder Titelmuster (KG.KON-000012).
 */
export async function getContracomologyDocuments(): Promise<DocumentRef[]> {
  const data = await kg<DocumentRegistry>('document-references-0.1.json');
  return (data.records ?? [])
    .filter((d) => Array.isArray(d.relatedKnowledgeDomains)
      && d.relatedKnowledgeDomains.some((id) => String(id).startsWith(`KD:${CONTRACOMOLOGY_DOMAIN}:`)))
    .map((d) => ({
      id: String(d.id),
      title: d.title ? String(d.title) : undefined,
      system: d.system ? String(d.system) : undefined,
      repo: d.sourceRepository ? String(d.sourceRepository) : undefined,
      path: d.sourcePath ? String(d.sourcePath) : undefined,
      status: d.status ? String(d.status) : undefined,
    }));
}

export type LegalInfo = {
  responsible: string;
  address: string;
  email: string;
  updated: string;
};

type LegalMaster = {
  updated?: string;
  responsible?: { name?: string; address?: string; email?: string };
};

type DocumentRegistry = { records?: Json[] };

export async function getLegalInfo(): Promise<LegalInfo> {
  const data = await readMirrorJson<LegalMaster>('registry/legal/impressum-master.json');
  const r = data?.responsible;
  if (!r?.name || !r.address || !r.email) {
    throw new Error('Required KG legal source LEGAL:L3:impressum-master is unavailable or incomplete');
  }
  return {
    responsible: r.name,
    address: r.address,
    email: r.email,
    updated: data?.updated ?? '',
  };
}

function resolveTemplate(text: string, info: LegalInfo): string {
  return text
    .replaceAll('{{ impressum.responsible.name }}', info.responsible)
    .replaceAll('{{ impressum.responsible.address }}', info.address)
    .replaceAll('{{ impressum.responsible.email }}', info.email)
    .replaceAll('{{ impressum.updated }}', info.updated);
}

function documentStatus(body: string, fallback: string): string {
  const match = body.match(/\*\*Status:\*\*\s*`([^`]+)`/i);
  return match?.[1] ?? fallback;
}

type MirrorManifest = { withheld?: { sourcePath: string }[] };

export type LegalDocument = { released: true; body: string; status: string } | { released: false };

/** Liefert den Rechtstext oder `released: false`, wenn der KG-Text noch nicht freigegeben ist. */
export async function getLegalDocument(kind: Exclude<LegalKind, 'imprint'>): Promise<LegalDocument> {
  const [registry, manifest, info] = await Promise.all([
    kg<DocumentRegistry>('document-references-0.1.json'),
    readMirrorJson<MirrorManifest>('MANIFEST.json'),
    getLegalInfo(),
  ]);

  const id = LEGAL_DOCUMENT_REFS[kind];
  const record = (registry.records ?? []).find((entry) => entry.id === id);
  if (!record) throw new Error(`Required KG legal DocumentReference ${id} is missing`);

  const sourcePath = String(record.sourcePath ?? '');
  if (record.sourceRepository !== KG_REPO || !sourcePath) {
    throw new Error(`KG legal DocumentReference ${id} does not point to a mirrored source`);
  }
  if (manifest.withheld?.some((entry) => entry.sourcePath === sourcePath)) return { released: false };

  const rawBody = await readMirror(sourcePath);
  return {
    released: true,
    body: resolveTemplate(rawBody, info),
    status: documentStatus(rawBody, String(record.status ?? 'unknown')),
  };
}

export type ArchiveSystem = { system: string; label: string };
export type ArchiveTarget = ArchiveSystem & { repo?: string; path?: string };

/** Volltext-Archive laut KG-System-Registry (`resolves_fulltext_from` des Contracomology-Records). */
export async function getArchiveSystems(): Promise<ArchiveSystem[]> {
  const registry = await kg<{ records?: Json[] }>('system-registry-0.1.json');
  const systems = registry?.records ?? [];
  const own = systems.find((s) => s.id === CONTRACOMOLOGY_SYSTEM);
  const allowed = Array.isArray(own?.resolves_fulltext_from) ? own.resolves_fulltext_from : [];
  return systems
    .filter((s) => allowed.includes(s.id) && s.name)
    .map((s) => ({ system: String(s.id), label: String(s.name) }));
}

/** Ordnet ein Dokument allein über sein Feld `system` einem Archiv zu; ohne Registry-Treffer `null`. */
export function resolveArchive(doc: DocumentRef, archives: ArchiveSystem[]): ArchiveTarget | null {
  const archive = archives.find((a) => a.system === doc.system);
  return archive ? { ...archive, repo: doc.repo, path: doc.path } : null;
}
