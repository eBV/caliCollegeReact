import SchoolCard from './SchoolCard.jsx';

export default function CardView({ schools, trackerStates, compareList, onTrack, onToggleCompare }) {
  if (!schools.length) {
    return (
      <div className="empty-state">
        <p>No schools match your current filters.</p>
        <p style={{fontSize:'12px',color:'var(--color-text-faint)'}}>Try adjusting the filters in the sidebar.</p>
      </div>
    );
  }

  return (
    <div className="cards-grid">
      {schools.map(school => (
        <SchoolCard
          key={school.id}
          school={school}
          trackerState={trackerStates[school.id]}
          inCompare={compareList.includes(school.id)}
          onTrack={onTrack}
          onToggleCompare={onToggleCompare}
        />
      ))}
    </div>
  );
}
