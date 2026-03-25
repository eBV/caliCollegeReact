const STATUS_LABELS = {
  not_started: 'Not Started', researching: 'Researching',
  in_progress: 'In Progress', submitted: 'Submitted',
  accepted: 'Accepted', waitlisted: 'Waitlisted',
  denied: 'Denied', enrolled: 'Enrolled',
};

function esc(val) {
  if (val === null || val === undefined) return '""';
  return '"' + String(val).replace(/"/g, '""') + '"';
}

const HEADERS = [
  'ID', 'Name', 'Full Name', 'Type', 'City', 'Region',
  'Distance (mi)', 'Student Pop', 'Division', 'Conference',
  'Basketball Rating', 'Baseball Rating', 'Combined Rating',
  'Tuition In-State', 'Tuition Out-of-State',
  'Application URL', 'Athletics URL', 'Mascot',
  'App Status', 'Priority', 'Coach Contacted', 'Date Applied',
  'Financial Aid Status', 'BBall Coach Email', 'Baseball Coach Email', 'Notes',
];

export function downloadCSV(schools, trackerStates) {
  const rows = [HEADERS.join(',')];

  schools.forEach(s => {
    const t = trackerStates[s.id] || {};
    rows.push([
      esc(s.id), esc(s.name), esc(s.fullName), esc(s.institutionType),
      esc(s.city), esc(s.region), esc(s.distanceFromLakewood), esc(s.studentPopulation),
      esc(s.division), esc(s.conference), esc(s.basketballRating), esc(s.baseballRating),
      esc(s.combinedRating), esc(s.tuitionInState), esc(s.tuitionOutOfState),
      esc(s.applicationURL), esc(s.athleticsURL), esc(s.mascot),
      esc(STATUS_LABELS[t.appStatus] || t.appStatus || 'Not Started'),
      esc(t.priority || 'medium'),
      esc(t.coachContacted ? 'Yes' : 'No'),
      esc(t.dateApplied || ''),
      esc(t.financialAidStatus || 'not_applied'),
      esc(t.basketballCoachEmail || ''),
      esc(t.baseballCoachEmail || ''),
      esc(t.notes || ''),
    ].join(','));
  });

  const csv = rows.join('\r\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const today = new Date().toISOString().split('T')[0];
  const a = document.createElement('a');
  a.href = url;
  a.download = `cali-college-tracker-${today}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
