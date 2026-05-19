import { useState, useMemo } from 'react'

export default function TechniqueTab({ patterns }) {
  const [query, setQuery] = useState('')

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (q.length < 2) return []
    const out = []
    for (const p of patterns) {
      for (const t of p.techniques) {
        if (t.desc.toLowerCase().includes(q)) {
          out.push({ pattern: p, movement: t })
        }
      }
    }
    return out
  }, [patterns, query])

  return (
    <div className="page">
      <div style={{ marginBottom: 16, color: 'var(--text-dim)', fontSize: 14 }}>
        Find which patterns and movements include a specific technique.
      </div>
      <input
        className="search-input"
        type="search"
        placeholder="e.g. side piercing kick, knife-hand…"
        value={query}
        onChange={e => setQuery(e.target.value)}
        style={{ marginBottom: 14 }}
      />
      {query.trim().length >= 2 && (
        <div className="results-count">
          {results.length} movement{results.length !== 1 ? 's' : ''} found
        </div>
      )}
      {results.map((r, i) => (
        <div key={i} className="tech-result-card">
          <div className="tech-result-pattern">
            {r.pattern.name} — Move {r.movement.no}
          </div>
          <div className="tech-result-desc">{r.movement.desc}</div>
        </div>
      ))}
      {query.trim().length >= 2 && results.length === 0 && (
        <div className="no-results">No movements found for "{query}".</div>
      )}
    </div>
  )
}
