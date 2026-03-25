function getDistanceBuckets(checked) {
  return checked.map(v => {
    if (v === '0-25')    return [0, 25];
    if (v === '25-50')   return [25, 50];
    if (v === '50-100')  return [50, 100];
    if (v === '100-200') return [100, 200];
    if (v === '200+')    return [200, Infinity];
    return null;
  }).filter(Boolean);
}

function getTuitionBuckets(checked) {
  return checked.map(v => {
    if (v === '0-1500')      return [0, 1500];
    if (v === '1500-7000')   return [1500, 7000];
    if (v === '7000-15000')  return [7000, 15000];
    if (v === '15000-30000') return [15000, 30000];
    if (v === '30000-60000') return [30000, 60000];
    if (v === '60000+')      return [60000, Infinity];
    return null;
  }).filter(Boolean);
}

function inBuckets(value, buckets) {
  if (buckets.length === 0) return false;
  return buckets.some(([lo, hi]) => value >= lo && value <= hi);
}

function matchesSearch(school, term) {
  if (!term) return true;
  const t = term.toLowerCase();
  return (
    school.name.toLowerCase().includes(t) ||
    (school.fullName || '').toLowerCase().includes(t) ||
    school.city.toLowerCase().includes(t) ||
    (school.conference || '').toLowerCase().includes(t) ||
    (school.mascot || '').toLowerCase().includes(t) ||
    (school.region || '').toLowerCase().includes(t)
  );
}

function applySort(schools, sortBy) {
  return [...schools].sort((a, b) => {
    switch (sortBy) {
      case 'distance_asc':    return a.distanceFromLakewood - b.distanceFromLakewood;
      case 'distance_desc':   return b.distanceFromLakewood - a.distanceFromLakewood;
      case 'name_asc':        return a.name.localeCompare(b.name);
      case 'tuition_asc':     return a.tuitionInState - b.tuitionInState;
      case 'tuition_desc':    return b.tuitionInState - a.tuitionInState;
      case 'basketball_desc': return b.basketballRating - a.basketballRating;
      case 'baseball_desc':   return b.baseballRating - a.baseballRating;
      case 'combined_desc':   return b.combinedRating - a.combinedRating;
      case 'population_desc': return b.studentPopulation - a.studentPopulation;
      case 'population_asc':  return a.studentPopulation - b.studentPopulation;
      default:                return a.distanceFromLakewood - b.distanceFromLakewood;
    }
  });
}

export function applyFilters(schools, opts, trackerStates) {
  const {
    searchTerm = '',
    sortBy = 'distance_asc',
    divisions = [],
    regions = [],
    types = [],
    distances = [],
    tuitions = [],
    minBasketball = 1,
    minBaseball = 1,
    appStatus = null,
  } = opts;

  const distanceBuckets = getDistanceBuckets(distances);
  const tuitionBuckets  = getTuitionBuckets(tuitions);

  const filtered = schools.filter(s => {
    if (distanceBuckets.length > 0 && !inBuckets(s.distanceFromLakewood, distanceBuckets)) return false;
    if (divisions.length > 0 && !divisions.includes(s.division)) return false;
    if (regions.length > 0 && !regions.includes(s.region)) return false;
    if (types.length > 0 && !types.includes(s.institutionType)) return false;
    if (tuitionBuckets.length > 0 && !inBuckets(s.tuitionInState, tuitionBuckets)) return false;
    if (s.basketballRating < minBasketball) return false;
    if (s.baseballRating < minBaseball) return false;
    if (appStatus && appStatus !== 'all') {
      const state = trackerStates[s.id];
      const status = state?.appStatus || 'not_started';
      if (status !== appStatus) return false;
    }
    if (!matchesSearch(s, searchTerm)) return false;
    return true;
  });

  return applySort(filtered, sortBy);
}
