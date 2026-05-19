import { useState, useMemo } from 'react'
import PatternDetail from './PatternDetail'

const BELT_LABELS = {
  white: 'White Belt',
  yellow: 'Yellow Belt',
  green: 'Green Belt',
  blue: 'Blue Belt',
  red: 'Red Belt',
  black: 'Black Belt',
}

const BELTS = ['all', 'white', 'yellow', 'green', 'blue', 'red', 'black']

function BeltDot({ belt }) {
  return <span className={`belt-dot ${belt}`} />
}

function PatternCard({ pattern, onClick }) {
  return (
    <div className="pattern-card" onClick={() => onClick(pattern)}>
      <BeltDot belt={pattern.belt} />
      <div className="pattern-card-info">
        <div className="pattern-card-name">
          {pattern.name}
          <span className="pattern-korean">{pattern.koreanName}</span>
        </div>
        <div className="pattern-card-meta">
          {pattern.grade} · {pattern.movements} movements · {BELT_LABELS[pattern.belt]}
        </div>
      </div>
      <span className="pattern-card-arrow">›</span>
    </div>
  )
}

export default function PatternsTab({ patterns }) {
  const [query, setQuery] = useState('')
  const [belt, setBelt] = useState('all')
  const [selected, setSelected] = useState(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return patterns.filter(p => {
      if (belt !== 'all' && p.belt !== belt) return false
      if (!q) return true
      return (
        p.name.toLowerCase().includes(q) ||
        p.koreanName.includes(q) ||
        p.meaning.toLowerCase().includes(q) ||
        p.grade.toLowerCase().includes(q) ||
        p.keyTechniques?.some(t => t.toLowerCase().includes(q)) ||
        p.techniques?.some(t => t.desc.toLowerCase().includes(q))
      )
    })
  }, [patterns, query, belt])

  if (selected) {
    return <PatternDetail pattern={selected} onBack={() => setSelected(null)} />
  }

  return (
    <div className="page">
      <div className="search-row">
        <input
          className="search-input"
          type="search"
          placeholder="Search patterns or techniques…"
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
      </div>
      <div className="chips" style={{ marginBottom: 16 }}>
        {BELTS.map(b => (
          <button
            key={b}
            className={`chip${belt === b ? ' active' : ''}`}
            data-belt={b}
            onClick={() => setBelt(b)}
          >
            {b === 'all' ? 'All' : BELT_LABELS[b].replace(' Belt', '')}
          </button>
        ))}
      </div>
      <div className="pattern-grid">
        {filtered.length === 0 && (
          <div className="no-results">No patterns match your search.</div>
        )}
        {filtered.map(p => (
          <PatternCard key={p.id} pattern={p} onClick={setSelected} />
        ))}
      </div>
    </div>
  )
}
