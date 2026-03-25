import AthleteProfile from './AthleteProfile.jsx';

const DIVISIONS = [
  { value: 'NCAA-D1',  label: 'NCAA Division I' },
  { value: 'NCAA-D2',  label: 'NCAA Division II' },
  { value: 'NCAA-D3',  label: 'NCAA Division III' },
  { value: 'NAIA',     label: 'NAIA' },
  { value: 'CCCAA',    label: 'Community College' },
];
const REGIONS = [
  { value: 'SoCal',   label: 'Southern California' },
  { value: 'NorCal',  label: 'Northern California' },
  { value: 'CentralCA', label: 'Central California' },
];
const TYPES = [
  { value: 'University',      label: 'University' },
  { value: 'CommunityCollege', label: 'Community College' },
];
const DISTANCES = [
  { value: '0-25',    label: 'Under 25 mi' },
  { value: '25-50',   label: '25–50 mi' },
  { value: '50-100',  label: '50–100 mi' },
  { value: '100-200', label: '100–200 mi' },
  { value: '200+',    label: '200+ mi' },
];
const TUITIONS = [
  { value: '0-1500',      label: 'Under $1,500' },
  { value: '1500-7000',   label: '$1,500–$7,000' },
  { value: '7000-15000',  label: '$7k–$15k' },
  { value: '15000-30000', label: '$15k–$30k' },
  { value: '30000-60000', label: '$30k–$60k' },
  { value: '60000+',      label: '$60k+' },
];

function CheckboxGroup({ items, selected, onChange }) {
  function toggle(value) {
    onChange(
      selected.includes(value)
        ? selected.filter(v => v !== value)
        : [...selected, value]
    );
  }
  return (
    <div className="checkbox-list">
      {items.map(({ value, label }) => (
        <label key={value} className="checkbox-item">
          <input
            type="checkbox"
            checked={selected.includes(value)}
            onChange={() => toggle(value)}
          />
          {label}
        </label>
      ))}
    </div>
  );
}

export default function FiltersPanel({ filters, onChange, onReset, isOpen }) {
  function set(key, val) { onChange({ ...filters, [key]: val }); }

  return (
    <div className={`filters-panel${isOpen ? ' filters--open' : ''}`}>
      <AthleteProfile />

      <div className="filters-header">
        <span className="filters-title">Filters</span>
        <button className="btn btn--ghost btn--xs" onClick={onReset}>Reset</button>
      </div>

      {/* Sort */}
      <div className="filter-group">
        <div className="filter-group-label">Sort By</div>
        <select
          className="filter-select"
          value={filters.sortBy}
          onChange={e => set('sortBy', e.target.value)}
        >
          <option value="distance_asc">Distance ↑</option>
          <option value="distance_desc">Distance ↓</option>
          <option value="name_asc">Name A–Z</option>
          <option value="tuition_asc">Tuition ↑</option>
          <option value="tuition_desc">Tuition ↓</option>
          <option value="basketball_desc">Basketball ↓</option>
          <option value="baseball_desc">Baseball ↓</option>
          <option value="combined_desc">Combined ↓</option>
          <option value="population_desc">Students ↓</option>
          <option value="population_asc">Students ↑</option>
        </select>
      </div>

      {/* Division */}
      <div className="filter-group">
        <div className="filter-group-label">Division</div>
        <CheckboxGroup items={DIVISIONS} selected={filters.divisions} onChange={v => set('divisions', v)} />
      </div>

      {/* Region */}
      <div className="filter-group">
        <div className="filter-group-label">Region</div>
        <CheckboxGroup items={REGIONS} selected={filters.regions} onChange={v => set('regions', v)} />
      </div>

      {/* Type */}
      <div className="filter-group">
        <div className="filter-group-label">Institution Type</div>
        <CheckboxGroup items={TYPES} selected={filters.types} onChange={v => set('types', v)} />
      </div>

      {/* Distance */}
      <div className="filter-group">
        <div className="filter-group-label">Distance from Lakewood</div>
        <CheckboxGroup items={DISTANCES} selected={filters.distances} onChange={v => set('distances', v)} />
      </div>

      {/* Tuition */}
      <div className="filter-group">
        <div className="filter-group-label">In-State Tuition</div>
        <CheckboxGroup items={TUITIONS} selected={filters.tuitions} onChange={v => set('tuitions', v)} />
      </div>

      {/* Basketball rating */}
      <div className="filter-group">
        <div className="filter-group-label">
          <span>Min Basketball</span>
          <span className="slider-value">
            {filters.minBasketball === 1 ? 'Any' : `${filters.minBasketball}★`}
          </span>
        </div>
        <input
          type="range" min="1" max="5" step="1"
          className="rating-slider"
          value={filters.minBasketball}
          onChange={e => set('minBasketball', Number(e.target.value))}
        />
        <div className="slider-labels"><span>Any</span><span>5★</span></div>
      </div>

      {/* Baseball rating */}
      <div className="filter-group">
        <div className="filter-group-label">
          <span>Min Baseball</span>
          <span className="slider-value">
            {filters.minBaseball === 1 ? 'Any' : `${filters.minBaseball}★`}
          </span>
        </div>
        <input
          type="range" min="1" max="5" step="1"
          className="rating-slider"
          value={filters.minBaseball}
          onChange={e => set('minBaseball', Number(e.target.value))}
        />
        <div className="slider-labels"><span>Any</span><span>5★</span></div>
      </div>
    </div>
  );
}
