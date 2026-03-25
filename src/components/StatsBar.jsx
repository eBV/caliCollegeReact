import { useMemo } from 'react';
import { SCHOOLS_DATA } from '../data/allSchools.js';

export default function StatsBar({ filteredCount, submittedCount }) {
  const stats = useMemo(() => {
    const d1  = SCHOOLS_DATA.filter(s => s.division === 'NCAA-D1').length;
    const cc  = SCHOOLS_DATA.filter(s => s.division === 'CCCAA').length;
    const near = SCHOOLS_DATA.filter(s => s.distanceFromLakewood <= 30).length;
    return { d1, cc, near };
  }, []);

  return (
    <div className="stats-bar">
      <div className="stat-chip stat-chip--highlight">
        <span className="stat-value">{filteredCount}</span>
        <span className="stat-label">Schools Shown</span>
      </div>
      <div className="stat-chip">
        <span className="stat-value">{stats.d1}</span>
        <span className="stat-label">D1 Programs</span>
      </div>
      <div className="stat-chip">
        <span className="stat-value">{stats.cc}</span>
        <span className="stat-label">Community Colleges</span>
      </div>
      <div className="stat-chip">
        <span className="stat-value">{stats.near}</span>
        <span className="stat-label">Within 30 mi</span>
      </div>
      <div className="stat-chip">
        <span className="stat-value">{submittedCount}</span>
        <span className="stat-label">Apps Submitted</span>
      </div>
    </div>
  );
}
