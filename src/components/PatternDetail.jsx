const BELT_LABELS = {
  white: 'White Belt',
  yellow: 'Yellow Belt',
  green: 'Green Belt',
  blue: 'Blue Belt',
  red: 'Red Belt',
  black: 'Black Belt',
}

export default function PatternDetail({ pattern, onBack }) {
  return (
    <div className="page">
      <button className="back-btn" onClick={onBack}>← Patterns</button>

      <div className="detail-header">
        <div className="detail-title">
          {pattern.name}{' '}
          <span style={{ color: 'var(--text-dim)', fontWeight: 400 }}>{pattern.koreanName}</span>
        </div>
        <div className="detail-subtitle">
          <span className="detail-meaning">"{pattern.meaning}"</span>
        </div>
        <div className="detail-meta-row">
          <span className="meta-pill">{pattern.grade}</span>
          <span className="meta-pill">{BELT_LABELS[pattern.belt]}</span>
          <span className="meta-pill">{pattern.movements} movements</span>
        </div>
      </div>

      <div className="detail-description">{pattern.description}</div>

      <div className="yt-block">
        {pattern.youtubeId ? (
          <div className="yt-embed">
            <iframe
              src={`https://www.youtube.com/embed/${pattern.youtubeId}`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              title={`${pattern.name} demonstration`}
            />
          </div>
        ) : (
          <div className="yt-placeholder">
            Video coming soon — add a YouTube ID to <code>patterns.json</code>
          </div>
        )}
      </div>

      {pattern.keyTechniques?.length > 0 && (
        <div style={{ marginBottom: 24 }}>
          <div className="section-label">Key Techniques</div>
          <div className="techniques-chips">
            {pattern.keyTechniques.map(t => (
              <span key={t} className="tech-chip">{t}</span>
            ))}
          </div>
        </div>
      )}

      <div className="section-label">Movements</div>
      <div className="movement-list">
        {pattern.techniques.map(t => (
          <div key={t.no} className="movement-row">
            <span className="movement-no">{t.no}</span>
            <span className="movement-desc">{t.desc}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
