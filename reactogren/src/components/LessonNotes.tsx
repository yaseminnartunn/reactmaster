import React, { useEffect, useState } from 'react';

const STORAGE_KEY = 'rms_lesson_notes_v1';

function loadAll(): Record<string, string> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const o = JSON.parse(raw) as Record<string, string>;
    return typeof o === 'object' && o ? o : {};
  } catch {
    return {};
  }
}

function saveAll(data: Record<string, string>) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

interface LessonNotesProps {
  lessonId: string;
  language: 'tr' | 'en';
}

export const LessonNotes: React.FC<LessonNotesProps> = ({ lessonId, language }) => {
  const [text, setText] = useState('');
  const [open, setOpen] = useState(false);
  const skipSave = React.useRef(true);

  useEffect(() => {
    skipSave.current = true;
    const all = loadAll();
    setText(all[lessonId] ?? '');
    const t = window.setTimeout(() => {
      skipSave.current = false;
    }, 0);
    return () => window.clearTimeout(t);
  }, [lessonId]);

  useEffect(() => {
    if (skipSave.current) return;
    const t = window.setTimeout(() => {
      const all = loadAll();
      all[lessonId] = text;
      saveAll(all);
    }, 400);
    return () => window.clearTimeout(t);
  }, [lessonId, text]);

  const L =
    language === 'tr'
      ? {
          title: 'Kişisel notlar',
          ph: 'Bu derse özel notunu yaz… (otomatik kaydedilir)',
          toggleOpen: 'Notları aç',
          toggleClose: 'Notları gizle',
        }
      : {
          title: 'Personal notes',
          ph: 'Write a note for this lesson… (auto-saved)',
          toggleOpen: 'Open notes',
          toggleClose: 'Hide notes',
        };

  return (
    <section className="lesson-notes glass-card">
      <button type="button" className="notes-toggle" onClick={() => setOpen((o) => !o)}>
        {open ? L.toggleClose : L.toggleOpen} — {L.title}
      </button>
      {open && (
        <>
          <h3 className="notes-h">{L.title}</h3>
          <textarea
            className="notes-ta"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={L.ph}
            rows={5}
            spellCheck
          />
        </>
      )}
      <style>{`
        .lesson-notes {
          margin: 1.25rem 0;
          padding: 0.75rem 1rem;
        }
        .notes-toggle {
          width: 100%;
          text-align: left;
          font-weight: 700;
          font-size: 0.88rem;
          color: var(--accent-primary);
          padding: 0.35rem 0;
          background: none;
        }
        .notes-toggle:hover { text-decoration: underline; }
        .notes-h {
          font-size: 0.95rem;
          margin: 0.5rem 0 0.35rem;
        }
        .notes-ta {
          width: 100%;
          resize: vertical;
          min-height: 100px;
          padding: 0.65rem 0.75rem;
          border-radius: 10px;
          border: 1px solid var(--border-color);
          background: var(--bg-primary);
          color: var(--text-primary);
          font-family: var(--font-main);
          font-size: 0.88rem;
          line-height: 1.45;
        }
      `}</style>
    </section>
  );
};
