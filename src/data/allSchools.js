import { SCHOOLS_DATA_BASE } from './schools.js';
import { SCHOOLS_EXTENDED } from './schoolsExtended.js';
import { COACH_DATA } from './coachData.js';
import { SCORECARD_DATA } from './scorecardData.js';

// Merge base + extended, dedup by ID
const base = [...SCHOOLS_DATA_BASE];
const existingIds = new Set(base.map(s => s.id));
SCHOOLS_EXTENDED.forEach(s => {
  if (!existingIds.has(s.id)) base.push(s);
});

// Overlay coach and scorecard data
export const SCHOOLS_DATA = base.map(school => {
  const result = { ...school };
  if (SCORECARD_DATA[school.id]) Object.assign(result, SCORECARD_DATA[school.id]);
  if (COACH_DATA[school.id])     Object.assign(result, COACH_DATA[school.id]);
  return result;
});
