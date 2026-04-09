export default function AthleteProfile() {
  return (
    <div className="athlete-panel">
      <div className="athlete-header">
        <div className="athlete-avatar">MV</div>
        <div className="athlete-info">
          <div className="athlete-name">Malik Vaden</div>
          <div className="athlete-meta">Wooster HS — Reno, NV</div>
          <div className="athlete-meta">Sr. (2026) · 5′11″ · #21</div>
        </div>
      </div>

      <div className="athlete-sports">
        <div className="athlete-sport-block">
          <div className="athlete-sport-label">🏀 Basketball</div>
          <div className="athlete-stat-grid">
            {[['12.4','PPG'],['4.8','RPG'],['2.0','APG'],['1.6','SPG']].map(([v,l]) => (
              <div className="athlete-stat" key={l}>
                <span className="astat-val">{v}</span>
                <span className="astat-lbl">{l}</span>
              </div>
            ))}
          </div>
          <div className="athlete-stat-sub">Career: 11.0 PPG · 35% FG · 32% 3P · 61% FT</div>
        </div>

        <div className="athlete-sport-block">
          <div className="athlete-sport-label">⚾ Baseball — CF</div>
          <div className="athlete-stat-grid">
            {[['.316','AVG'],['.386','OBP'],['.746','OPS'],['38','RBI']].map(([v,l]) => (
              <div className="athlete-stat" key={l}>
                <span className="astat-val">{v}</span>
                <span className="astat-lbl">{l}</span>
              </div>
            ))}
          </div>
          <div className="athlete-stat-sub">84 GP · 71 H · .354 soph · .338 junior · .298 senior</div>
        </div>
      </div>

      <div className="athlete-links">
        <a className="athlete-link" href="https://www.maxpreps.com/nv/reno/wooster-colts/athletes/malik-vaden/basketball/stats/?careerid=9nfc63bvo76aa" target="_blank" rel="noopener noreferrer">
          🏀 BBall Stats ↗
        </a>
        <a className="athlete-link" href="https://www.maxpreps.com/nv/reno/wooster-colts/athletes/malik-vaden/baseball/stats/?careerid=9nfc63bvo76aa" target="_blank" rel="noopener noreferrer">
          ⚾ Baseball Stats ↗
        </a>
      </div>
    </div>
  );
}
