export function apiKey(): string {
  const override = typeof window !== 'undefined' ? window.__ENV?.OMDB_API_KEY : undefined
  if (typeof override === 'string') {
    return override.trim()
  }
  return (__OMDB_API_KEY__ || '').trim()
}
