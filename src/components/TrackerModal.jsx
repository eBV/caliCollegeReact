import { useState, useEffect, useCallback } from 'react';
import { sendBasketball, sendBaseball } from '../utils/emailTemplates.js';

const DIVISION_LABELS = { 'NCAA-D1':'NCAA D-I','NCAA-D2':'NCAA D-II','NCAA-D3':'NCAA D-III','NAIA':'NAIA','CCCAA':'Community College' };
const DIVISION_CLASSES = { 'NCAA-D1':'badge--d1','NCAA-D2':'badge--d2','NCAA-D3':'badge--d3','NAIA':'badge--naia','CCCAA':'badge--cccaa' };

export default function TrackerModal({ school, trackerState, onSave, onClose }) {
  const isOpen = !!school;

  const [form, setForm] = useState({
    priority: 'medium', appStatus: 'not_started', dateApplied: '',
    coachContacted: false, financialAidStatus: 'not_applied',
    basketballCoachEmail: '', baseballCoachEmail: '', notes: '',
  });

  useEffect(() => {
    if (school && trackerState) {
      setForm({
        priority:             trackerState.priority || 'medium',
        appStatus:            trackerState.appStatus || 'not_started',
        dateApplied:          trackerState.dateApplied || '',
        coachContacted:       !!trackerState.coachContacted,
        financialAidStatus:   trackerState.financialAidStatus || 'not_applied',
        basketballCoachEmail: trackerState.basketballCoachEmail || school.basketballCoachEmail || '',
        baseballCoachEmail:   trackerState.baseballCoachEmail  || school.baseballCoachEmail  || '',
        notes:                trackerState.notes || '',
      });
    }
  }, [school, trackerState]);

  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape') onClose(); }
    if (isOpen) document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  function set(key, val) { setForm(f => ({ ...f, [key]: val })); }

  function handleSave() {
    onSave(school.id, form);
    onClose();
  }

  if (!school) return null;

  const bballEmail = form.basketballCoachEmail || school.basketballCoachEmail || '';
  const baseEmail  = form.baseballCoachEmail  || school.baseballCoachEmail  || '';
  const bballCoach = school.basketballCoach || '';
  const baseCoach  = school.baseballCoach   || '';

  return (
    <div
      className={`modal-overlay${isOpen ? ' open' : ''}`}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="modal" role="dialog" aria-modal="true">
        {/* Header */}
        <div className="modal-header">
          <div className="modal-school-info">
            <div className="modal-title">{school.name}</div>
            <div className="modal-school-meta">
              <span className={`badge ${DIVISION_CLASSES[school.division]||''}`}>
                {DIVISION_LABELS[school.division]||school.division}
              </span>
              <span className="modal-city">{school.city}, CA</span>
              <span className="modal-distance">{school.distanceFromLakewood} miles from Lakewood</span>
            </div>
            {(bballEmail || baseEmail) && (
              <div className="modal-coach-emails">
                {bballEmail && <a href={`mailto:${bballEmail}`} className="coach-link">🏀 {bballEmail}</a>}
                {baseEmail  && <a href={`mailto:${baseEmail}`}  className="coach-link">⚾ {baseEmail}</a>}
              </div>
            )}
          </div>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        {/* Body */}
        <div className="modal-body">
          <div className="modal-form-grid">
            <div className="form-group">
              <label className="form-label">Priority</label>
              <select className="form-select" value={form.priority} onChange={e => set('priority', e.target.value)}>
                <option value="top">🔴 Top Priority</option>
                <option value="high">🟠 High</option>
                <option value="medium">🟡 Medium</option>
                <option value="low">🟢 Low</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Application Status</label>
              <select className="form-select" value={form.appStatus} onChange={e => set('appStatus', e.target.value)}>
                <option value="not_started">Not Started</option>
                <option value="researching">Researching</option>
                <option value="in_progress">In Progress</option>
                <option value="submitted">Submitted</option>
                <option value="accepted">Accepted</option>
                <option value="waitlisted">Waitlisted</option>
                <option value="denied">Denied</option>
                <option value="enrolled">Enrolled</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Date Applied</label>
              <input type="date" className="form-input" value={form.dateApplied} onChange={e => set('dateApplied', e.target.value)} />
            </div>

            <div className="form-group">
              <label className="form-label">Financial Aid Status</label>
              <select className="form-select" value={form.financialAidStatus} onChange={e => set('financialAidStatus', e.target.value)}>
                <option value="not_applied">Not Applied</option>
                <option value="applied">Applied</option>
                <option value="received_offer">Received Offer</option>
                <option value="accepted_offer">Accepted Offer</option>
                <option value="declined">Declined</option>
              </select>
            </div>

            <div className="form-group form-group--full">
              <label className="checkbox-label">
                <input type="checkbox" checked={form.coachContacted} onChange={e => set('coachContacted', e.target.checked)} />
                Coach Contacted
              </label>
            </div>

            <div className="form-group">
              <label className="form-label">Basketball Coach Email</label>
              <input type="email" className="form-input" value={form.basketballCoachEmail}
                onChange={e => set('basketballCoachEmail', e.target.value)}
                placeholder={school.basketballCoachEmail || 'Enter email'} />
            </div>

            <div className="form-group">
              <label className="form-label">Baseball Coach Email</label>
              <input type="email" className="form-input" value={form.baseballCoachEmail}
                onChange={e => set('baseballCoachEmail', e.target.value)}
                placeholder={school.baseballCoachEmail || 'Enter email'} />
            </div>

            <div className="form-group form-group--full">
              <label className="form-label">Notes</label>
              <textarea className="form-textarea" value={form.notes}
                onChange={e => set('notes', e.target.value)}
                placeholder="Visit dates, contact notes, scholarship info…" />
            </div>
          </div>
        </div>

        {/* Email actions */}
        <div className="modal-email-actions">
          <div className="email-actions-label">📧 Send Recruitment Email</div>
          <div className="email-actions-row">
            <button className="btn btn--email btn--email-bball"
              onClick={() => sendBasketball(bballEmail, bballCoach)}>
              🏀 Email Basketball Coach
              {bballCoach && <span className="coach-name-hint"> · {bballCoach}</span>}
            </button>
            <button className="btn btn--email btn--email-base"
              onClick={() => sendBaseball(baseEmail, baseCoach)}>
              ⚾ Email Baseball Coach
              {baseCoach && <span className="coach-name-hint"> · {baseCoach}</span>}
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="modal-footer">
          <div className="modal-links">
            <a href={school.applicationURL} target="_blank" rel="noopener noreferrer" className="modal-link">Apply Now ↗</a>
            <a href={school.athleticsURL}   target="_blank" rel="noopener noreferrer" className="modal-link">Athletics ↗</a>
          </div>
          <div className="modal-actions">
            <button className="btn btn--ghost" onClick={onClose}>Cancel</button>
            <button className="btn btn--primary" onClick={handleSave}>Save</button>
          </div>
        </div>
      </div>
    </div>
  );
}
