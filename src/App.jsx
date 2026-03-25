import { useState, useMemo, useCallback, lazy, Suspense } from 'react';
import { SCHOOLS_DATA } from './data/allSchools.js';
import { applyFilters } from './utils/filters.js';
import { downloadCSV } from './utils/exportCSV.js';
import { useStore } from './hooks/useStore.js';
import { useToast } from './hooks/useToast.js';

import Header from './components/Header.jsx';
import StatsBar from './components/StatsBar.jsx';
import FiltersPanel from './components/sidebar/FiltersPanel.jsx';
import CardView from './components/views/CardView.jsx';
import TableView from './components/views/TableView.jsx';
const MapView = lazy(() => import('./components/views/MapView.jsx'));
import CompareView from './components/views/CompareView.jsx';
import TrackerModal from './components/TrackerModal.jsx';
import Toast from './components/Toast.jsx';

const DEFAULT_FILTERS = {
  searchTerm: '', sortBy: 'distance_asc',
  divisions: [], regions: [], types: [],
  distances: [], tuitions: [],
  minBasketball: 1, minBaseball: 1,
  appStatus: null,
};

const VIEWS = ['cards', 'table', 'map', 'compare'];

export default function App() {
  const [view, setView]               = useState('cards');
  const [filters, setFilters]         = useState(DEFAULT_FILTERS);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [trackerSchoolId, setTrackerSchoolId] = useState(null);

  const { trackerStates, syncStatus, getSchool, saveSchool, compareList, toggleCompare, submittedCount } = useStore();
  const { toasts, showToast } = useToast();

  const filtered = useMemo(
    () => applyFilters(SCHOOLS_DATA, filters, trackerStates),
    [filters, trackerStates]
  );

  const trackerSchool = useMemo(
    () => trackerSchoolId ? SCHOOLS_DATA.find(s => s.id === trackerSchoolId) : null,
    [trackerSchoolId]
  );

  const openTracker         = useCallback((id) => setTrackerSchoolId(id), []);
  const closeTracker        = useCallback(() => setTrackerSchoolId(null), []);
  const handleSave          = useCallback((id, data) => { saveSchool(id, data); showToast('Saved!', 'success'); }, [saveSchool, showToast]);
  const handleToggleCompare = useCallback((id) => {
    const ok = toggleCompare(id);
    if (!ok) showToast('Max 4 schools in Compare. Remove one first.', 'warning');
  }, [toggleCompare, showToast]);
  const handleExport        = useCallback(() => { downloadCSV(SCHOOLS_DATA, trackerStates); showToast('CSV exported!', 'success'); }, [trackerStates, showToast]);
  const resetFilters        = useCallback(() => { setFilters(DEFAULT_FILTERS); showToast('Filters reset', 'info'); }, [showToast]);

  return (
    <>
      <Header
        searchTerm={filters.searchTerm}
        onSearch={v => setFilters(f => ({ ...f, searchTerm: v }))}
        onExport={handleExport}
        onFiltersToggle={() => setSidebarOpen(o => !o)}
        resultsCount={filtered.length}
        syncStatus={syncStatus}
      />

      <StatsBar filteredCount={filtered.length} submittedCount={submittedCount} />

      <div className="app-layout">
        {/* Sidebar overlay on mobile */}
        {sidebarOpen && (
          <div className="filters-overlay visible" onClick={() => setSidebarOpen(false)} />
        )}

        <FiltersPanel
          filters={filters}
          onChange={setFilters}
          onReset={resetFilters}
          isOpen={sidebarOpen}
        />

        <div className="main-content">
          {/* View tabs */}
          <div className="view-tabs">
            {VIEWS.map(v => (
              <button
                key={v}
                className={`view-tab${view === v ? ' view-tab--active' : ''}`}
                onClick={() => setView(v)}
              >
                {v === 'cards' && '⊞ Cards'}
                {v === 'table' && '≡ Table'}
                {v === 'map'   && '🗺 Map'}
                {v === 'compare' && (
                  <>⚖ Compare{compareList.length > 0 && (
                    <span className="compare-count">{compareList.length}</span>
                  )}</>
                )}
              </button>
            ))}
          </div>

          {/* Results bar */}
          <div className="results-bar">
            <span className="results-count">{filtered.length} school{filtered.length !== 1 ? 's' : ''}</span>
            <span className="results-hint">Click a card to track your application</span>
          </div>

          {/* Views */}
          {view === 'cards' && (
            <div className="view-section view-section--active">
              <CardView
                schools={filtered}
                trackerStates={trackerStates}
                compareList={compareList}
                onTrack={openTracker}
                onToggleCompare={handleToggleCompare}
              />
            </div>
          )}
          {view === 'table' && (
            <div className="view-section view-section--active">
              <TableView
                schools={filtered}
                trackerStates={trackerStates}
                onTrack={openTracker}
              />
            </div>
          )}
          {view === 'map' && (
            <div className="view-section view-section--active" style={{display:'flex',flexDirection:'column'}}>
              <Suspense fallback={<div style={{padding:'40px',textAlign:'center',color:'var(--color-text-faint)'}}>Loading map…</div>}>
                <MapView schools={filtered} onTrack={openTracker} />
              </Suspense>
            </div>
          )}
          {view === 'compare' && (
            <div className="view-section view-section--active" style={{overflowY:'auto'}}>
              <CompareView
                compareList={compareList}
                trackerStates={trackerStates}
                onToggleCompare={handleToggleCompare}
              />
            </div>
          )}
        </div>
      </div>

      <TrackerModal
        school={trackerSchool}
        trackerState={trackerSchool ? getSchool(trackerSchool.id) : null}
        onSave={handleSave}
        onClose={closeTracker}
      />

      <Toast toasts={toasts} />
    </>
  );
}
