const nextConfig = {
  // lib/kg.ts liest den KG-Mirror zur Laufzeit; die Dateien müssen im Server-Bundle liegen.
  outputFileTracingIncludes: { '/*': ['./data/kg-mirror/**/*'] },
};
export default nextConfig;
