import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useApp } from '../context/AppContext';
import { Moon, Sun, Languages, Menu, X, Search, Clock, AlertCircle } from 'lucide-react';
import type { Lesson } from '../types';

const BADGE_ICONS: Record<string, string> = {
  beginner: '🌱',
  explorer: '🔭',
  practitioner: '⚡',
  master: '👑',
};

const MAX_BADGE_SLOTS = 4;

interface HeaderProps {
  onToggleSidebar: () => void;
  isSidebarOpen: boolean;
  lessons: Lesson[];
  onPickLesson: (id: string) => void;
  lessonView: boolean;
  readingProgress: number;
  totalLessons: number;
  onDashboard: () => void;
  onErrorLibrary: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onToggleSidebar,
  isSidebarOpen,
  lessons,
  onPickLesson,
  lessonView,
  readingProgress,
  totalLessons,
  onDashboard,
  onErrorLibrary,
}) => {
  const { theme, toggleTheme, language, setLanguage, progress } = useApp();
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let start = Number(sessionStorage.getItem('rmsStudyStart'));
    if (!start || Number.isNaN(start)) {
      start = Date.now();
      sessionStorage.setItem('rmsStudyStart', String(start));
    }
    const tick = () => setElapsed(Math.floor((Date.now() - start) / 1000));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey) return;
      const t = e.target as HTMLElement;
      if (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable) return;
      e.preventDefault();
      inputRef.current?.focus();
      setOpen(true);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (needle.length < 1) return [];
    const lang = language;
    return lessons
      .filter((lesson) => {
        const t = lesson[lang];
        const blob = `${t.title} ${t.description} ${t.content} ${lesson.slug}`.toLowerCase();
        return blob.includes(needle);
      })
      .slice(0, 8);
  }, [q, lessons, language]);

  const pick = useCallback(
    (id: string) => {
      onPickLesson(id);
      setQ('');
      setOpen(false);
    },
    [onPickLesson],
  );

  const mm = String(Math.floor(elapsed / 60)).padStart(2, '0');
  const ss = String(elapsed % 60).padStart(2, '0');

  const L = language === 'tr'
    ? {
        searchPh: 'Konu ara… (/ ile odak)',
        rozet: 'Rozet',
        konu: 'Konu',
        okuma: 'Okuma',
        oturum: 'Oturum',
      }
    : {
        searchPh: 'Search topics… (press /)',
        rozet: 'Badges',
        konu: 'Topics',
        okuma: 'Reading',
        oturum: 'Session',
      };

  const completed = progress.completedLessons.length;

  return (
    <header
      className="glass-card app-header"
      style={{
        margin: '1rem',
        padding: '0.75rem 1.25rem',
        position: 'sticky',
        top: '1rem',
        zIndex: 100,
        borderRadius: '1rem',
      }}
    >
      <div className="header-row">
        <div className="header-left">
          <button type="button" onClick={onToggleSidebar} className="mobile-menu-btn" aria-label="Menu">
            {isSidebarOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <div className="brand-block" onClick={onDashboard} style={{ cursor: 'pointer' }}>
            <div className="brand-logo">
              <svg width="22" height="22" viewBox="-11.5 -10.23174 23 20.46348" fill="#fff">
                <circle cx="0" cy="0" r="2.05" fill="#fff" />
                <g stroke="#fff" strokeWidth="1" fill="none">
                  <ellipse rx="11" ry="4.2" />
                  <ellipse rx="11" ry="4.2" transform="rotate(60)" />
                  <ellipse rx="11" ry="4.2" transform="rotate(120)" />
                </g>
              </svg>
            </div>
            <h1 className="brand-title">
              React<span className="gradient-text">Master</span>
            </h1>
          </div>
        </div>

        <div className="header-search" ref={wrapRef}>
          <div className="search-inner">
            <Search size={18} className="search-ico" />
            <input
              ref={inputRef}
              type="search"
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setOpen(true);
              }}
              onFocus={() => setOpen(true)}
              placeholder={L.searchPh}
              className="search-input"
              autoComplete="off"
            />
          </div>
          {open && results.length > 0 && (
            <ul className="search-results">
              {results.map((lesson) => (
                <li key={lesson.id}>
                  <button type="button" className="search-hit" onClick={() => pick(lesson.id)}>
                    <span className="hit-title">{lesson[language].title}</span>
                    <span className="hit-sub">{lesson.difficulty}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="header-right">
          <button 
            type="button" 
            className="icon-btn" 
            onClick={onErrorLibrary}
            title={language === 'tr' ? 'Hata Kütüphanesi' : 'Error Library'}
          >
            <AlertCircle size={18} />
          </button>
          <div className="stat-cluster" title={L.oturum}>
            <Clock size={15} />
            <span className="mono">{mm}:{ss}</span>
          </div>
          <div className="stat-cluster" title={L.rozet}>
            <span>
              {progress.badges.map((b) => (
                <span key={b} className="badge-ico">
                  {BADGE_ICONS[b] ?? '⭐'}
                </span>
              ))}
            </span>
            <span className="stat-num">
              {progress.badges.length}/{MAX_BADGE_SLOTS}
            </span>
          </div>
          <div className="stat-cluster" title={L.konu}>
            <span className="stat-num">
              {completed}/{totalLessons}
            </span>
          </div>
          {lessonView && (
            <div className="read-wrap" title={L.okuma}>
              <div className="read-bar">
                <div className="read-fill" style={{ width: `${readingProgress}%` }} />
              </div>
              <span className="read-pct">{readingProgress}%</span>
            </div>
          )}

          <div className="progress-pill">
            <span>🏆 {progress.points} XP</span>
          </div>

          <button
            type="button"
            onClick={() => setLanguage(language === 'tr' ? 'en' : 'tr')}
            className="icon-btn"
            title={language === 'tr' ? 'Switch to English' : 'Türkçe\'ye Geç'}
          >
            <Languages size={18} />
            <span className="lang-mini">{language.toUpperCase()}</span>
          </button>

          <button type="button" onClick={toggleTheme} className="icon-btn" title="Theme">
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>
        </div>
      </div>

      <style>{`
        .app-header {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .header-row {
          display: flex;
          align-items: center;
          gap: 1rem;
          flex-wrap: wrap;
        }
        .header-left {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        .brand-block {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .brand-logo {
          width: 38px;
          height: 38px;
          background: linear-gradient(135deg, #61dafb, #00d8ff);
          border-radius: 10px;
          display: grid;
          place-items: center;
          box-shadow: 0 4px 12px rgba(97, 218, 251, 0.35);
        }
        .brand-title {
          font-size: 1.35rem;
          font-weight: 800;
          letter-spacing: -0.5px;
        }
        .header-search {
          flex: 1;
          min-width: 200px;
          max-width: 420px;
          position: relative;
        }
        .search-inner {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: var(--bg-tertiary);
          border: 1px solid var(--border-color);
          border-radius: 12px;
          padding: 0.45rem 0.75rem;
        }
        .search-ico { color: var(--text-secondary); flex-shrink: 0; }
        .search-input {
          flex: 1;
          border: none;
          background: transparent;
          color: var(--text-primary);
          font-size: 0.95rem;
          outline: none;
          min-width: 0;
        }
        .search-results {
          position: absolute;
          left: 0;
          right: 0;
          top: calc(100% + 6px);
          list-style: none;
          margin: 0;
          padding: 0.35rem;
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          border-radius: 12px;
          box-shadow: var(--shadow);
          max-height: 320px;
          overflow-y: auto;
          z-index: 120;
        }
        .search-hit {
          width: 100%;
          text-align: left;
          padding: 0.6rem 0.75rem;
          border-radius: 8px;
          border: none;
          background: transparent;
          color: var(--text-primary);
          cursor: pointer;
          display: flex;
          flex-direction: column;
          gap: 0.15rem;
        }
        .search-hit:hover { background: var(--bg-tertiary); }
        .hit-title { font-weight: 600; font-size: 0.9rem; }
        .hit-sub { font-size: 0.75rem; color: var(--text-secondary); text-transform: capitalize; }
        .header-right {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          flex-wrap: wrap;
          margin-left: auto;
        }
        .stat-cluster {
          display: flex;
          align-items: center;
          gap: 0.35rem;
          font-size: 0.78rem;
          font-weight: 600;
          color: var(--text-secondary);
          background: var(--bg-tertiary);
          padding: 0.35rem 0.55rem;
          border-radius: 999px;
        }
        .stat-num { color: var(--text-primary); }
        .badge-ico { margin-right: 2px; }
        .mono { font-variant-numeric: tabular-nums; color: var(--text-primary); }
        .read-wrap {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--text-secondary);
        }
        .read-bar {
          width: 72px;
          height: 6px;
          border-radius: 99px;
          background: var(--border-color);
          overflow: hidden;
        }
        .read-fill {
          height: 100%;
          border-radius: 99px;
          background: linear-gradient(90deg, #04aa6d, #22c55e);
          transition: width 0.15s ease-out;
        }
        .read-pct { min-width: 34px; text-align: right; color: #04aa6d; }
        .progress-pill {
          background: var(--bg-tertiary);
          padding: 0.35rem 0.75rem;
          border-radius: 2rem;
          font-size: 0.82rem;
          font-weight: 700;
          white-space: nowrap;
        }
        .icon-btn {
          width: 40px;
          height: 40px;
          border-radius: 12px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: var(--bg-tertiary);
          color: var(--text-primary);
          transition: all 0.2s ease;
        }
        .icon-btn:hover {
          background: var(--border-color);
          transform: translateY(-1px);
        }
        .lang-mini { font-size: 0.65rem; font-weight: 800; }
        .mobile-menu-btn {
          display: none;
          padding: 0.35rem;
          border-radius: 10px;
          background: var(--bg-tertiary);
          color: var(--text-primary);
        }
        @media (max-width: 1100px) {
          .header-search { max-width: none; order: 3; width: 100%; flex-basis: 100%; }
          .header-right { margin-left: 0; width: 100%; justify-content: flex-start; }
        }
        @media (max-width: 768px) {
          .mobile-menu-btn { display: block; }
          .progress-pill { display: none; }
          .read-wrap { display: none; }
          .stat-cluster { font-size: 0.72rem; }
        }
      `}</style>
    </header>
  );
};
