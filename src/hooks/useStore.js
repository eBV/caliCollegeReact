import { useState, useCallback, useMemo, useEffect, useRef } from 'react';

const STORAGE_KEY    = 'caliCollegeTracker';
const SCHEMA_VERSION = 1;
const ROW_ID         = 1; // single shared row

const DEFAULT_SCHOOL_STATE = {
  priority: 'medium',
  appStatus: 'not_started',
  dateApplied: '',
  coachContacted: false,
  basketballCoachEmail: '',
  baseballCoachEmail: '',
  financialAidStatus: 'not_applied',
  notes: '',
  inCompare: false,
};

/* ── localStorage helpers (instant cache) ── */
function loadLocal() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const data = JSON.parse(raw);
    if (!data || data.version !== SCHEMA_VERSION) return {};
    return data.schools || {};
  } catch {
    return {};
  }
}

function saveLocal(schools) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      version: SCHEMA_VERSION,
      schools,
      lastUpdated: new Date().toISOString(),
    }));
  } catch { /* quota exceeded — ignore */ }
}

/* ── Hook ── */
export function useStore() {
  // Seed from localStorage so the UI is instant on load
  const [schools, setSchools] = useState(() => loadLocal());
  const [syncStatus, setSyncStatus] = useState('connecting'); // 'connecting' | 'synced' | 'error'
  const debounceRef = useRef(null);

  // Supabase client ref — populated after dynamic import
  const sbRef = useRef(null);

  /* Debounced Supabase write — 500ms after last change */
  const pushToSupabase = useCallback((nextSchools) => {
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(async () => {
      const sb = sbRef.current;
      if (!sb) return;
      const { error } = await sb
        .from('tracker')
        .upsert({ id: ROW_ID, schools: nextSchools, updated_at: new Date().toISOString() });
      if (error) {
        console.warn('Supabase write failed:', error.message);
        setSyncStatus('error');
      } else {
        setSyncStatus('synced');
      }
    }, 500);
  }, []);

  /* On mount: lazy-load Supabase, fetch state, subscribe to realtime */
  useEffect(() => {
    let channel;
    import('../lib/supabase.js').then(({ supabase }) => {
      sbRef.current = supabase;

      // 1. Fetch latest from Supabase (overrides stale localStorage)
      supabase
        .from('tracker')
        .select('schools')
        .eq('id', ROW_ID)
        .single()
        .then(({ data, error }) => {
          if (!error && data?.schools) {
            setSchools(data.schools);
            saveLocal(data.schools);
          }
          setSyncStatus('synced');
        })
        .catch(() => setSyncStatus('error'));

      // 2. Realtime — another device saved, update this one
      channel = supabase
        .channel('tracker-sync')
        .on(
          'postgres_changes',
          { event: 'UPDATE', schema: 'public', table: 'tracker', filter: `id=eq.${ROW_ID}` },
          (payload) => {
            const remote = payload.new.schools;
            setSchools(remote);
            saveLocal(remote);
            setSyncStatus('synced');
          }
        )
        .subscribe();
    });

    return () => { channel && sbRef.current?.removeChannel(channel); };
  }, []);

  /* ── Public API ── */
  const getSchool = useCallback((id) => {
    return { ...DEFAULT_SCHOOL_STATE, ...(schools[id] || {}) };
  }, [schools]);

  const saveSchool = useCallback((id, updates) => {
    setSchools(prev => {
      const next = {
        ...prev,
        [id]: { ...DEFAULT_SCHOOL_STATE, ...(prev[id] || {}), ...updates },
      };
      saveLocal(next);
      pushToSupabase(next);
      setSyncStatus('connecting');
      return next;
    });
  }, [pushToSupabase]);

  const compareList = useMemo(
    () => Object.entries(schools).filter(([, s]) => s.inCompare).map(([id]) => id),
    [schools]
  );

  const toggleCompare = useCallback((id) => {
    const current = { ...DEFAULT_SCHOOL_STATE, ...(schools[id] || {}) };
    if (!current.inCompare && compareList.length >= 4) return false;
    setSchools(prev => {
      const next = {
        ...prev,
        [id]: { ...DEFAULT_SCHOOL_STATE, ...(prev[id] || {}), inCompare: !current.inCompare },
      };
      saveLocal(next);
      pushToSupabase(next);
      setSyncStatus('connecting');
      return next;
    });
    return true;
  }, [schools, compareList, pushToSupabase]);

  const submittedCount = useMemo(
    () => Object.values(schools)
      .filter(s => ['submitted', 'accepted', 'waitlisted', 'enrolled'].includes(s.appStatus))
      .length,
    [schools]
  );

  return {
    trackerStates: schools,
    syncStatus,   // 'connecting' | 'synced' | 'error'
    getSchool,
    saveSchool,
    compareList,
    toggleCompare,
    submittedCount,
  };
}
