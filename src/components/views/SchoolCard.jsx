import { memo } from 'react';

const DIVISION_LABELS = { 'NCAA-D1':'D1','NCAA-D2':'D2','NCAA-D3':'D3','NAIA':'NAIA','CCCAA':'CC' };
const DIVISION_CLASSES = { 'NCAA-D1':'badge--d1','NCAA-D2':'badge--d2','NCAA-D3':'badge--d3','NAIA':'badge--naia','CCCAA':'badge--cccaa' };
const STATUS_LABELS = {
  not_started:'Not Started', researching:'Researching', in_progress:'In Progress',
  submitted:'Submitted', accepted:'Accepted ✓', waitlisted:'Waitlisted',
  denied:'Denied', enrolled:'Enrolled ★',
};
const PRIORITY_LABELS = { top:'🔴', high:'🟠', medium:'🟡', low:'🟢' };

function Stars({ rating, max = 5 }) {
  return (
    <span className="stars">
      {Array.from({ length: max }, (_, i) => (
        <span key={i} className={i < rating ? 'star-filled' : 'star-empty'}>★</span>
      ))}
    </span>
  );
}

function AdmitBadge({ rate }) {
  if (rate == null) return null;
  const pct = Math.round(rate * 100);
  const cls = rate < 0.15 ? 'admit--elite' : rate < 0.40 ? 'admit--selective' : rate < 0.70 ? 'admit--moderate' : 'admit--open';
  const label = rate < 0.15 ? 'Elite' : rate < 0.40 ? 'Selective' : rate < 0.70 ? 'Moderate' : 'Accessible';
  return <span className={`admit-badge ${cls}`}>{pct}% admit · {label}</span>;
}

function formatTuition(amount) {
  if (amount < 2000) return `$${amount.toLocaleString()}/yr`;
  return `$${Math.round(amount / 1000)}k/yr`;
}

function SchoolCard({ school, trackerState, inCompare, onTrack, onToggleCompare }) {
  const appStatus = trackerState?.appStatus || 'not_started';
  const priority  = trackerState?.priority || 'medium';

  return (
    <div className={`school-card${inCompare ? ' school-card--compare' : ''}`} onClick={() => onTrack(school.id)}>
      <div className="card-header">
        <div className="card-header-left">
          <span className={`badge ${DIVISION_CLASSES[school.division] || ''}`}>
            {DIVISION_LABELS[school.division] || school.division}
          </span>
          {priority !== 'medium' && (
            <span title={`Priority: ${priority}`}>{PRIORITY_LABELS[priority]}</span>
          )}
        </div>
        <span className={`status-pill status-${appStatus}`}>
          {STATUS_LABELS[appStatus] || appStatus}
        </span>
      </div>

      <h3 className="card-name">
        {school.schoolColors?.[0] && (
          <span
            className="school-color-dot"
            style={{ background: school.schoolColors[0] }}
            title={school.name + ' colors'}
          />
        )}
        {school.name}
      </h3>

      <div className="card-meta">
        <span className="card-city">{school.city}</span>
        <span className="card-distance">{school.distanceFromLakewood} mi</span>
        <span style={{fontSize:'11px',color:'var(--color-text-faint)',fontStyle:'italic'}}>{school.conference}</span>
      </div>

      <div className="card-ratings">
        <div className="card-rating-item">🏀 <Stars rating={school.basketballRating} /></div>
        <div className="card-rating-item">⚾ <Stars rating={school.baseballRating} /></div>
      </div>

      <div className="card-info">
        <span className="card-tuition">{formatTuition(school.tuitionInState)} in-state</span>
        <span className="card-enrollment">{Math.round(school.studentPopulation / 1000)}k students</span>
      </div>

      {school.acceptanceRate != null && (
        <div className="card-admit-row">
          <AdmitBadge rate={school.acceptanceRate} />
        </div>
      )}

      <p className="card-notes">{school.notes}</p>

      <div className="card-footer">
        <button
          className="card-btn card-btn--track"
          data-action="track"
          onClick={e => { e.stopPropagation(); onTrack(school.id); }}
        >
          Track App
        </button>
        <button
          className={`card-btn card-btn--compare${inCompare ? ' active' : ''}`}
          onClick={e => { e.stopPropagation(); onToggleCompare(school.id); }}
        >
          {inCompare ? '✓ In Compare' : '+ Compare'}
        </button>
        <a
          className="card-btn card-btn--apply"
          href={school.applicationURL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={e => e.stopPropagation()}
        >
          Apply ↗
        </a>
      </div>
    </div>
  );
}

export default memo(SchoolCard, (prev, next) =>
  prev.school === next.school &&
  prev.trackerState === next.trackerState &&
  prev.inCompare === next.inCompare &&
  prev.onTrack === next.onTrack &&
  prev.onToggleCompare === next.onToggleCompare
);
