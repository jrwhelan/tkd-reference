import { useState } from 'react'
import PatternsTab from './components/PatternsTab'
import TechniqueTab from './components/TechniqueTab'
import GlossaryTab from './components/GlossaryTab'
import patternsData from './data/patterns.json'
import terminologyData from './data/terminology.json'

const TABS = [
  { id: 'patterns',   label: 'Patterns' },
  { id: 'techniques', label: 'By Technique' },
  { id: 'glossary',   label: 'Glossary' },
]

export default function App() {
  const [tab, setTab] = useState('patterns')

  return (
    <>
      <nav className="nav">
        {TABS.map(t => (
          <button
            key={t.id}
            className={`nav-btn${tab === t.id ? ' active' : ''}`}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </nav>
      {tab === 'patterns'   && <PatternsTab patterns={patternsData} />}
      {tab === 'techniques' && <TechniqueTab patterns={patternsData} />}
      {tab === 'glossary'   && <GlossaryTab terminology={terminologyData} />}
    </>
  )
}
