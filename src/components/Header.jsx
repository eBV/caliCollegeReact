import { useState } from 'react';

const SYNC_UI = {
  connecting: { dot: '#FFC107', label: 'Saving…' },
  synced:     { dot: '#28A745', label: 'Synced'  },
  error:      { dot: '#DC3545', label: 'Offline' },
};

export default function Header({ searchTerm, onSearch, onExport, onFiltersToggle, resultsCount, syncStatus }) {
  const sync = SYNC_UI[syncStatus] || SYNC_UI.connecting;
  const [showClear, setShowClear] = useState(false);

  function handleSearch(e) {
    const val = e.target.value;
    setShowClear(val.length > 0);
    onSearch(val);
  }

  function handleClear() {
    setShowClear(false);
    onSearch('');
  }

  return (
    <header className="site-header">
      <div className="header-left">
        <div className="site-logo">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="15" fill="#C41E3A" stroke="#8B0000" strokeWidth="2"/>
            <text x="16" y="21" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold" fontFamily="Oswald, sans-serif">CA</text>
          </svg>
          <div className="site-logo-text">
            <span className="site-title">CA College Athletics</span>
            <span className="site-subtitle">Malik Vaden · Class of 2026 · Recruitment Dashboard</span>
          </div>
        </div>
      </div>

      <div className="header-center">
        <div className="search-wrap">
          <svg className="search-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
          <input
            type="text"
            className="search-input"
            placeholder="Search schools, cities, conferences…"
            value={searchTerm}
            onChange={handleSearch}
          />
          {showClear && (
            <button className="search-clear visible" onClick={handleClear}>✕</button>
          )}
        </div>
      </div>

      <div className="header-right">
        <span style={{display:'flex',alignItems:'center',gap:'5px',fontSize:'11px',color:'var(--color-text-faint)'}}>
          <span style={{width:'7px',height:'7px',borderRadius:'50%',background:sync.dot,flexShrink:0,
            boxShadow: syncStatus === 'synced' ? `0 0 6px ${sync.dot}` : 'none',
            transition:'background 0.3s, box-shadow 0.3s'}} />
          {sync.label}
        </span>
        <button className="btn btn--ghost btn--sm" onClick={onExport}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
          </svg>
          <span>Export CSV</span>
        </button>
        <button className="btn btn--ghost btn--sm filters-toggle-btn" onClick={onFiltersToggle} id="filters-toggle">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="4" y1="6" x2="20" y2="6"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="11" y1="18" x2="13" y2="18"/>
          </svg>
          <span>Filters</span>
        </button>
      </div>
    </header>
  );
}
