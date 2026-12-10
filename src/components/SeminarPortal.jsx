import React, { useState, useRef, useEffect } from 'react';
import { SvgCheck, SvgChevronRight, SvgLock, SvgUnlock } from './Icons.jsx';

const STORAGE_UNLOCKED_KEY = 'biochem_unlocked_seminars';
const STORAGE_SELECTED_KEY = 'biochem_selected_seminar';

function readUnlockedIds() {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_UNLOCKED_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function readSelectedId(seminars) {
  try {
    const saved = window.sessionStorage.getItem(STORAGE_SELECTED_KEY);
    if (saved && seminars.some((s) => s.id === saved)) return saved;
  } catch {
    // ignore storage errors
  }
  return seminars[0]?.id || null;
}

export default function SeminarPortal({ seminars, onStartSeminar }) {
  const [selectedId, setSelectedId] = useState(() => readSelectedId(seminars));
  const [unlockedIds, setUnlockedIds] = useState(() => readUnlockedIds());
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const inputRef = useRef(null);

  const selectedSeminar = seminars.find((s) => s.id === selectedId) || seminars[0];
  const isSelectedUnlocked = selectedSeminar ? unlockedIds.includes(selectedSeminar.id) : false;

  useEffect(() => {
    try {
      if (selectedId) {
        window.sessionStorage.setItem(STORAGE_SELECTED_KEY, selectedId);
      }
    } catch {
      // ignore storage errors
    }
    if (!isSelectedUnlocked) {
      inputRef.current?.focus();
    }
  }, [selectedId, isSelectedUnlocked]);

  const handleSelectSeminar = (seminar) => {
    setSelectedId(seminar.id);
    setPassword('');
    setError('');
  };

  const handleUnlock = (e) => {
    e.preventDefault();
    if (!selectedSeminar) return;
    if (isSelectedUnlocked) {
      onStartSeminar(selectedSeminar);
      return;
    }
    if (password.trim() === selectedSeminar.password) {
      setError('');
      const nextUnlocked = Array.from(new Set([...unlockedIds, selectedSeminar.id]));
      setUnlockedIds(nextUnlocked);
      try {
        window.sessionStorage.setItem(STORAGE_UNLOCKED_KEY, JSON.stringify(nextUnlocked));
      } catch {
        // ignore storage errors
      }
      onStartSeminar(selectedSeminar);
    } else {
      setError('Incorrect password. Enter the seminar password to launch.');
      inputRef.current?.focus();
    }
  };

  const selectedTotalBeats = selectedSeminar
    ? selectedSeminar.scenes.reduce((acc, sc) => acc + sc.beats.length, 0)
    : 0;

  return (
    <div className="presentation-viewport portal-mode" data-theme={selectedSeminar?.theme || 'sulfur'}>
      <div className="portal-shell">
        <header className="slide-header-stamp portal-header">
          <div className="slide-title-block">
            <div className="scene-kicker">FIRST YEAR MBBS BIOCHEMISTRY | SEMINAR DIRECTORY</div>
            <h1 className="scene-title">Biochemistry Seminar Portal</h1>
          </div>

          <div className="header-right-meta">
            {selectedSeminar && (
              <div className="presenter-stamp">
                <span>
                  Presenter: <strong>{selectedSeminar.presenter}</strong>
                </span>
                <span className="presenter-divider" />
                <span>
                  Roll No: <strong>{selectedSeminar.rollNo}</strong>
                </span>
                <span className="presenter-divider" />
                <span>First Year MBBS</span>
              </div>
            )}
          </div>
        </header>

        <main className="portal-main">
          <section className="portal-directory" aria-label="Available Seminars">
            <div className="portal-hero-banner">
              <div className="portal-hero-eyebrow">CURATED LECTURE DECKS</div>
              <h2 className="portal-hero-heading">Select a Seminar Topic</h2>
              <p className="portal-hero-copy">
                Interactive animated pathways built for lecture projection. Choose a presenter card below to unlock and launch.
              </p>
            </div>

            <div className="seminar-list">
              {seminars.map((seminar) => {
                const isSelected = seminar.id === selectedSeminar?.id;
                const isUnlocked = unlockedIds.includes(seminar.id);
                const totalBeats = seminar.scenes.reduce((acc, s) => acc + s.beats.length, 0);
                return (
                  <button
                    key={seminar.id}
                    type="button"
                    className={`seminar-option-card ${isSelected ? 'is-selected' : ''}`}
                    style={{ '--card-accent': seminar.accent || '#b45309' }}
                    onClick={() => handleSelectSeminar(seminar)}
                  >
                    <div className="seminar-number-badge">{seminar.number}</div>
                    <div className="seminar-option-info">
                      <div className="seminar-option-top">
                        <span className="seminar-option-name">{seminar.displayName || seminar.name}</span>
                        <span className={`seminar-lock-pill ${isUnlocked ? 'is-unlocked' : ''}`}>
                          {isUnlocked ? <SvgUnlock size={12} /> : <SvgLock size={12} />}
                          <span>{isUnlocked ? 'Unlocked' : 'Protected'}</span>
                        </span>
                      </div>
                      <div className="seminar-option-topic">{seminar.topic}</div>
                      <div className="seminar-option-desc">{seminar.description}</div>
                      <div className="seminar-option-meta">
                        <span>
                          {seminar.presenter} (Roll {seminar.rollNo})
                        </span>
                        <span>{seminar.scenes.length} Slides</span>
                        <span>{totalBeats} Beats</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {selectedSeminar && (
            <aside className="portal-password-panel" aria-label="Seminar Access Panel">
              <div className="password-card" style={{ '--panel-accent': selectedSeminar.accent || '#0369a1' }}>
                <div className="password-card-top">
                  <div className={`password-card-badge ${isSelectedUnlocked ? 'is-unlocked' : ''}`}>
                    {isSelectedUnlocked ? <SvgUnlock size={14} /> : <SvgLock size={14} />}
                    <span>SEMINAR #{selectedSeminar.number}</span>
                  </div>
                  <span className="password-card-stats">
                    {selectedSeminar.scenes.length} Slides • {selectedTotalBeats} Beats
                  </span>
                </div>

                <h2 className="password-card-title">{selectedSeminar.displayName || selectedSeminar.name}</h2>
                <p className="password-card-subtitle">{selectedSeminar.topic}</p>

                <div className="password-presenter-strip">
                  <div>
                    <span className="strip-label">Presenter</span>
                    <strong>{selectedSeminar.presenter}</strong>
                  </div>
                  <div>
                    <span className="strip-label">Roll No</span>
                    <strong>{selectedSeminar.rollNo}</strong>
                  </div>
                  <div>
                    <span className="strip-label">Course</span>
                    <strong>First Year MBBS</strong>
                  </div>
                </div>

                <div className="password-syllabus-preview">
                  <div className="syllabus-preview-label">INCLUDED SLIDES</div>
                  <ul className="syllabus-preview-list">
                    {selectedSeminar.scenes.map((sc, idx) => (
                      <li key={sc.id}>
                        <span className="syllabus-num">0{idx + 1}</span>
                        <span className="syllabus-name">{sc.title}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <form className="password-form" onSubmit={handleUnlock}>
                  {isSelectedUnlocked ? (
                    <div className="session-unlocked-banner">
                      <SvgCheck size={15} />
                      <span>Unlocked for this browser session — ready to present.</span>
                    </div>
                  ) : (
                    <>
                      <label htmlFor="seminar-password-input" className="password-label">
                        Seminar Password
                      </label>
                      <div className="password-input-row">
                        <input
                          ref={inputRef}
                          id="seminar-password-input"
                          type={showPassword ? 'text' : 'password'}
                          className={`password-input ${error ? 'has-error' : ''}`}
                          placeholder="Enter seminar password"
                          value={password}
                          onChange={(e) => {
                            setPassword(e.target.value);
                            if (error) setError('');
                          }}
                          autoComplete="off"
                        />
                        <button
                          type="button"
                          className="password-toggle-btn"
                          onClick={() => setShowPassword((prev) => !prev)}
                        >
                          {showPassword ? 'Hide' : 'Show'}
                        </button>
                      </div>

                      {error && (
                        <div className="password-error" role="alert">
                          {error}
                        </div>
                      )}
                    </>
                  )}

                  <button type="submit" className="password-submit-btn">
                    <span>Launch Seminar</span>
                    <SvgChevronRight size={17} />
                  </button>
                </form>
              </div>
            </aside>
          )}
        </main>
      </div>
    </div>
  );
}
