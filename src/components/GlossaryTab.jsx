import { useState, useMemo } from 'react'

const SECTIONS = [
  { key: 'stances',  label: 'Stances' },
  { key: 'blocks',   label: 'Blocks' },
  { key: 'strikes',  label: 'Strikes & Punches' },
  { key: 'kicks',    label: 'Kicks' },
  { key: 'patterns', label: 'Patterns (Tul)' },
  { key: 'commands', label: 'Commands' },
  { key: 'theory',   label: 'General Theory' },
]

export default function GlossaryTab({ terminology }) {
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return terminology
    const result = {}
    for (const { key } of SECTIONS) {
      const rows = (terminology[key] || []).filter(
        r =>
          r.korean.toLowerCase().includes(q) ||
          r.english.toLowerCase().includes(q) ||
          r.notes.toLowerCase().includes(q)
      )
      if (rows.length) result[key] = rows
    }
    return result
  }, [terminology, query])

  return (
    <div className="page">
      <input
        className="search-input"
        type="search"
        placeholder="Search Korean or English terms…"
        value={query}
        onChange={e => setQuery(e.target.value)}
        style={{ marginBottom: 20 }}
      />
      {SECTIONS.map(({ key, label }) => {
        const rows = filtered[key]
        if (!rows?.length) return null
        return (
          <div key={key} className="glossary-section">
            <div className="glossary-section-title">{label}</div>
            <table className="glossary-table">
              <tbody>
                {rows.map((r, i) => (
                  <tr key={i}>
                    <td>{r.korean}</td>
                    <td>{r.english}</td>
                    <td>{r.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      })}
    </div>
  )
}
