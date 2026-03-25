import { useState } from 'react';

const DIVISION_LABELS = { 'NCAA-D1':'D1','NCAA-D2':'D2','NCAA-D3':'D3','NAIA':'NAIA','CCCAA':'CC' };
const DIVISION_CLASSES = { 'NCAA-D1':'badge--d1','NCAA-D2':'badge--d2','NCAA-D3':'badge--d3','NAIA':'badge--naia','CCCAA':'badge--cccaa' };
const STATUS_LABELS = {
  not_started:'Not Started', researching:'Researching', in_progress:'In Progress',
  submitted:'Submitted', accepted:'Accepted ✓', waitlisted:'Waitlisted',
  denied:'Denied', enrolled:'Enrolled ★',
};

function Stars({ rating }) {
  return (
    <span className="stars" style={{fontSize:'11px'}}>
      {Array.from({length:5},(_,i) => (
        <span key={i} className={i < rating ? 'star-filled':'star-empty'}>★</span>
      ))}
    </span>
  );
}

const COLUMNS = [
  { key: 'name',               label: 'School',      sortKey: 'name' },
  { key: 'division',           label: 'Div',         sortKey: null },
  { key: 'city',               label: 'City',        sortKey: null },
  { key: 'distanceFromLakewood', label: 'Dist',      sortKey: 'dist' },
  { key: 'basketballRating',   label: '🏀',          sortKey: 'bball' },
  { key: 'baseballRating',     label: '⚾',          sortKey: 'base' },
  { key: 'combinedRating',     label: 'Combo',       sortKey: 'combo' },
  { key: 'tuitionInState',     label: 'Tuition',     sortKey: 'tuition' },
  { key: 'studentPopulation',  label: 'Students',    sortKey: 'pop' },
  { key: 'conference',         label: 'Conference',  sortKey: null },
  { key: 'appStatus',          label: 'Status',      sortKey: null },
  { key: 'apply',              label: 'Apply',       sortKey: null },
];

export default function TableView({ schools, trackerStates, onTrack }) {
  const [sort, setSort] = useState({ key: 'dist', dir: 'asc' });

  function toggleSort(key) {
    if (!key) return;
    setSort(prev => prev.key === key ? { key, dir: prev.dir === 'asc' ? 'desc' : 'asc' } : { key, dir: 'asc' });
  }

  const sorted = [...schools].sort((a, b) => {
    const mult = sort.dir === 'asc' ? 1 : -1;
    switch (sort.key) {
      case 'name':    return mult * a.name.localeCompare(b.name);
      case 'dist':    return mult * (a.distanceFromLakewood - b.distanceFromLakewood);
      case 'bball':   return mult * (a.basketballRating - b.basketballRating);
      case 'base':    return mult * (a.baseballRating - b.baseballRating);
      case 'combo':   return mult * (a.combinedRating - b.combinedRating);
      case 'tuition': return mult * (a.tuitionInState - b.tuitionInState);
      case 'pop':     return mult * (a.studentPopulation - b.studentPopulation);
      default: return 0;
    }
  });

  return (
    <div className="table-wrap">
      <table className="schools-table">
        <thead>
          <tr>
            {COLUMNS.map(col => (
              <th
                key={col.key}
                className={sort.key === col.sortKey ? `sort-${sort.dir}` : ''}
                onClick={() => toggleSort(col.sortKey)}
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sorted.map(school => {
            const t = trackerStates[school.id] || {};
            const appStatus = t.appStatus || 'not_started';
            return (
              <tr key={school.id}>
                <td>
                  <div className="table-school-name">{school.name}</div>
                  <div style={{fontSize:'10px',color:'var(--color-text-faint)'}}>{school.city}</div>
                </td>
                <td>
                  <span className={`badge badge--xs ${DIVISION_CLASSES[school.division]||''}`}>
                    {DIVISION_LABELS[school.division]||school.division}
                  </span>
                </td>
                <td style={{fontSize:'12px'}}>{school.city}</td>
                <td style={{fontSize:'12px'}}>{school.distanceFromLakewood} mi</td>
                <td><Stars rating={school.basketballRating} /></td>
                <td><Stars rating={school.baseballRating} /></td>
                <td style={{fontSize:'12px',color:'var(--color-text)'}}>{school.combinedRating?.toFixed(1)}</td>
                <td style={{fontSize:'12px'}}>
                  ${school.tuitionInState < 2000
                    ? school.tuitionInState.toLocaleString()
                    : `${Math.round(school.tuitionInState/1000)}k`}
                </td>
                <td style={{fontSize:'12px'}}>{Math.round(school.studentPopulation/1000)}k</td>
                <td style={{fontSize:'11px',color:'var(--color-text-faint)',fontStyle:'italic'}}>{school.conference}</td>
                <td>
                  <span className={`status-pill status-${appStatus}`} style={{fontSize:'10px'}}>
                    {STATUS_LABELS[appStatus]||appStatus}
                  </span>
                </td>
                <td>
                  <div style={{display:'flex',gap:'4px',flexWrap:'wrap'}}>
                    <button className="table-btn table-btn--track" onClick={() => onTrack(school.id)}>Track</button>
                    <a className="table-link" href={school.applicationURL} target="_blank" rel="noopener noreferrer">Apply ↗</a>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
