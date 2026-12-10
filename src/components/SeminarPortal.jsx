import React, { useState, useRef, useEffect } from 'react';
import { SvgChevronRight, SvgLock } from './Icons.jsx';

export default function SeminarPortal({ seminars, onStartSeminar }) {
  const [selectedId, setSelectedId] = useState(seminars[0]?.id || null);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const inputRef = useRef(null);

  const selectedSeminar = seminars.find((s) => s.id === selectedId) || seminars[0];

  useEffect(() => {
    inputRef.current?.focus();
  }, [selectedId]);

  const handleSelectSeminar = (seminar) => {
    setSelectedId(seminar.id);
    setPassword('');
    setError('');
  };

  const handleUnlock = (e) => {
    e.preventDefault();
    if (!selectedSeminar) return;
    if (password.trim() === selectedSeminar.password) {
      setError('');
      onStartSeminar(selectedSeminar);
    } else {
      setError('Incorrect password. Enter the seminar password to start.');
      inputRef.current?.focus();
    }
  };

  return (
    <div className="presentation-viewport portal-mode">
      <div className="portal-shell">
        <header className="slide-header-stamp">
          <div className="slide-title-block">
            <div className="scene-kicker">FIRST YEAR MBBS BIOCHEMISTRY | SEMINAR PORTAL</div>
            <h1 className="scene-title">Biochemistry Seminar Directory</h1>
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
            <div className="portal-section-label">
              SELECT SEMINAR TOPIC ({seminars.length} AVAILABLE — SCROLL LIST)
            </div>

            <div className="seminar-list">
              {seminars.map((seminar) => {
                const isSelected = seminar.id === selectedSeminar?.id;
                const totalBeats = seminar.scenes.reduce((acc, s) => acc + s.beats.length, 0);
                return (
                  <button
                    key={seminar.id}
                    type="button"
                    className={`seminar-option-card ${isSelected ? 'is-selected' : ''}`}
                    onClick={() => handleSelectSeminar(seminar)}
                  >
                    <div className="seminar-number-badge">{seminar.number}</div>
                    <div className="seminar-option-info">
                      <div className="seminar-option-top">
                        <span className="seminar-option-name">{seminar.name}</span>
                        <span className="seminar-lock-pill">
                          <SvgLock size={12} />
                          <span>Protected</span>
                        </span>
                      </div>
                      <div className="seminar-option-topic">{seminar.topic}</div>
                      <div className="seminar-option-desc">{seminar.description}</div>
                      <div className="seminar-option-meta">
                        <span>{seminar.presenter} (Roll {seminar.rollNo})</span>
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
            <section className="portal-password-panel" aria-label="Seminar Password Verification">
              <div className="password-card">
                <div className="password-card-badge">
                  <SvgLock size={15} />
                  <span>SEMINAR #{selectedSeminar.number} ACCESS</span>
                </div>

                <h2 className="password-card-title">{selectedSeminar.name}</h2>
                <p className="password-card-subtitle">
                  {selectedSeminar.topic} — {selectedSeminar.presenter} (Roll No: {selectedSeminar.rollNo}, First Year MBBS)
                </p>

                <form className="password-form" onSubmit={handleUnlock}>
                  <label htmlFor="seminar-password-input" className="password-label">
                    Password Section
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

                  <button type="submit" className="password-submit-btn">
                    <span>Start {selectedSeminar.name} Seminar</span>
                    <SvgChevronRight size={16} />
                  </button>
                </form>
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
