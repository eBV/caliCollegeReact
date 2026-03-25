import { SCHOOLS_DATA } from '../../data/allSchools.js';

const DIVISION_LABELS = { 'NCAA-D1':'NCAA D-I','NCAA-D2':'NCAA D-II','NCAA-D3':'NCAA D-III','NAIA':'NAIA','CCCAA':'Community College' };
const DIVISION_CLASSES = { 'NCAA-D1':'badge--d1','NCAA-D2':'badge--d2','NCAA-D3':'badge--d3','NAIA':'badge--naia','CCCAA':'badge--cccaa' };
const STATUS_LABELS = {
  not_started:'Not Started', researching:'Researching', in_progress:'In Progress',
  submitted:'Submitted', accepted:'Accepted ✓', waitlisted:'Waitlisted',
  denied:'Denied', enrolled:'Enrolled ★',
};

function Stars({ rating }) {
  return (
    <span className="stars">
      {Array.from({length:5},(_,i)=>(
        <span key={i} className={i<rating?'star-filled':'star-empty'}>★</span>
      ))}
    </span>
  );
}

function best(vals, higher = true) {
  const nums = vals.filter(v => v != null && !isNaN(v));
  if (!nums.length) return null;
  return higher ? Math.max(...nums) : Math.min(...nums);
}

export default function CompareView({ compareList, trackerStates, onToggleCompare }) {
  if (!compareList.length) {
    return (
      <div className="compare-empty">
        <p>No schools selected for comparison.</p>
        <p className="compare-empty-hint">Click "+ Compare" on any school card to add up to 4 schools.</p>
      </div>
    );
  }

  const schools = compareList
    .map(id => SCHOOLS_DATA.find(s => s.id === id))
    .filter(Boolean);

  const cols = schools.length + 1; // label col + school cols

  const gridStyle = { gridTemplateColumns: `180px repeat(${schools.length}, 1fr)` };

  function Row({ label, values, higher, fmt = v => v }) {
    const nums = values.map(v => (typeof v === 'number' ? v : null));
    const bestVal = best(nums, higher);
    return (
      <div className="compare-row">
        <div className="compare-label">{label}</div>
        {values.map((v, i) => (
          <div key={i} className={v === bestVal && bestVal !== null ? 'compare-best' : ''}>
            {fmt(v)}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="compare-wrap">
      <div className="compare-grid" style={gridStyle}>
        {/* Header row */}
        <div className="compare-label" style={{background:'var(--color-surface-2)'}}>School</div>
        {schools.map(s => (
          <div key={s.id} className="compare-header">
            <div style={{display:'flex',alignItems:'flex-start',justifyContent:'space-between'}}>
              <span className={`badge ${DIVISION_CLASSES[s.division]||''}`} style={{fontSize:'10px'}}>
                {DIVISION_LABELS[s.division]||s.division}
              </span>
              <button
                className="compare-remove"
                onClick={() => onToggleCompare(s.id)}
                title="Remove"
              >✕</button>
            </div>
            <div className="compare-school-name">{s.name}</div>
            <div style={{fontSize:'11px',color:'var(--color-text-faint)'}}>{s.city}</div>
          </div>
        ))}

        {/* Data rows */}
        <Row label="Conference"    values={schools.map(s=>s.conference)} fmt={v=>v||'—'} />
        <Row label="Distance"      values={schools.map(s=>s.distanceFromLakewood)} higher={false}
             fmt={v=>v!=null?`${v} mi`:'—'} />
        <Row label="Basketball ★"  values={schools.map(s=>s.basketballRating)} higher={true}
             fmt={v=><Stars rating={v||0}/>} />
        <Row label="Baseball ★"    values={schools.map(s=>s.baseballRating)} higher={true}
             fmt={v=><Stars rating={v||0}/>} />
        <Row label="Combined"      values={schools.map(s=>s.combinedRating)} higher={true}
             fmt={v=>v!=null?v.toFixed(1):'—'} />
        <Row label="In-State Tuition" values={schools.map(s=>s.tuitionInState)} higher={false}
             fmt={v=>v!=null?`$${v.toLocaleString()}`:'—'} />
        <Row label="Out-of-State"  values={schools.map(s=>s.tuitionOutOfState)} higher={false}
             fmt={v=>v!=null?`$${v.toLocaleString()}`:'—'} />
        <Row label="Students"      values={schools.map(s=>s.studentPopulation)} higher={true}
             fmt={v=>v!=null?`${Math.round(v/1000)}k`:'—'} />
        {schools.some(s=>s.acceptanceRate!=null) && (
          <Row label="Acceptance Rate" values={schools.map(s=>s.acceptanceRate)} higher={false}
               fmt={v=>v!=null?`${Math.round(v*100)}%`:'—'} />
        )}

        {/* Tracker status */}
        <div className="compare-label">App Status</div>
        {schools.map(s => {
          const t = trackerStates[s.id] || {};
          const status = t.appStatus || 'not_started';
          return (
            <div key={s.id}>
              <span className={`status-pill status-${status}`} style={{fontSize:'11px'}}>
                {STATUS_LABELS[status]||status}
              </span>
            </div>
          );
        })}

        {/* Links */}
        <div className="compare-label">Apply</div>
        {schools.map(s => (
          <div key={s.id}>
            <a className="modal-link" href={s.applicationURL} target="_blank" rel="noopener noreferrer">
              Apply ↗
            </a>
          </div>
        ))}

        {/* Notes */}
        <div className="compare-label">Notes</div>
        {schools.map(s => (
          <div key={s.id} style={{fontSize:'12px',color:'var(--color-text-muted)'}}>{s.notes}</div>
        ))}
      </div>
    </div>
  );
}
