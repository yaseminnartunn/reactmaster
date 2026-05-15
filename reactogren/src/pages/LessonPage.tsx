import React, { useEffect, useMemo, useState } from 'react';
import type { Lesson } from '../types';
import { useApp } from '../context/AppContext';
import { useEmpathy } from '../context/EmpathyContext';
import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight, HelpCircle, ChevronRight, BookOpen, Scan, ListTree, Baby, Briefcase, Lightbulb } from 'lucide-react';
import Prism from 'prismjs';
import 'prismjs/themes/prism-tomorrow.css';
import 'prismjs/components/prism-jsx';
import 'prismjs/components/prism-tsx';
import confetti from 'canvas-confetti';
import { lessonBodySections } from '../data/articleLegacy';
import { getConceptMapBySlug } from '../data/visualMaps';
import { ArticleBody, extractHeadings } from '../components/ArticleBody';
import { VisualConceptMap } from '../components/VisualConceptMap';
import { CurriculumChainMap } from '../components/CurriculumChainMap';
import { LessonNotes } from '../components/LessonNotes';
import { tripleHints } from '../utils/quizHints';

interface LessonPageProps {
  lesson: Lesson;
  onNext: () => void;
  onReadingProgress?: (pct: number) => void;
  focusMode: boolean;
  onToggleFocus: () => void;
}

export const LessonPage: React.FC<LessonPageProps> = ({
  lesson,
  onNext,
  onReadingProgress,
  focusMode,
  onToggleFocus,
}) => {
  const { language, completeLesson, addPoints, progress } = useApp();
  const { level: empathyLevel, setLevel: setEmpathyLevel } = useEmpathy();
  const [showQuiz, setShowQuiz] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isQuizCorrect, setIsQuizCorrect] = useState<boolean | null>(null);
  const [hintLevel, setHintLevel] = useState(0);

  const lc = lesson[language];
  const quizHints = useMemo(() => tripleHints(lc.quiz[0], language), [lc, language]);
  const sections = useMemo(() => lessonBodySections(lc, language), [lc, language]);
  const headings = useMemo(() => extractHeadings(sections), [sections]);
  const conceptMap = useMemo(() => getConceptMapBySlug(lesson.slug), [lesson.slug]);

  const progressRef = React.useRef(onReadingProgress);
  progressRef.current = onReadingProgress;

  useEffect(() => {
    const id = requestAnimationFrame(() => Prism.highlightAll());
    return () => cancelAnimationFrame(id);
  }, [sections, showQuiz]);

  useEffect(() => {
    setShowQuiz(false);
    setSelectedAnswer(null);
    setIsQuizCorrect(null);
    setHintLevel(0);
    const el = document.querySelector('.content-area');
    if (el instanceof HTMLElement) el.scrollTo(0, 0);
    else window.scrollTo(0, 0);
    progressRef.current?.(0);
  }, [lesson.id, language]);

  useEffect(() => {
    const el = document.querySelector('.content-area');
    if (!(el instanceof HTMLElement)) return;
    const onScroll = () => {
      const max = el.scrollHeight - el.clientHeight;
      const pct = max <= 0 ? 100 : Math.min(100, Math.round((el.scrollTop / max) * 100));
      progressRef.current?.(pct);
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => el.removeEventListener('scroll', onScroll);
  }, [lesson.id]);

  const handleQuizSubmit = () => {
    const correct = selectedAnswer === lc.quiz[0].correctAnswer;
    setIsQuizCorrect(correct);
    if (correct) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });
      addPoints(20);
    }
  };

  const handleComplete = () => {
    completeLesson(lesson.id);
    onNext();
  };

  const isCompleted = progress.completedLessons.includes(lesson.id);

  const L = language === 'tr'
    ? {
        course: 'TSX Eğitimi',
        quiz: 'Konu testini çöz',
        check: 'Kontrol et',
        ok: 'Harika! Doğru cevap.',
        bad: 'Maalesef yanlış.',
        complete: 'Dersi tamamla ve ilerle',
        retry: 'Tekrar dene',
        done: 'Bu dersi tamamladınız!',
        nextLesson: 'Sıradaki ders',
        toc: 'Bu sayfada',
        focusOn: 'Odak modu',
        focusOff: 'Odaktan çık',
        junior: 'Junior',
        senior: 'Senior',
        hint: 'İpucu',
        hintsExhausted: 'Tüm ipuçları açıldı',
      }
    : {
        course: 'TSX Course',
        quiz: 'Take lesson quiz',
        check: 'Check answer',
        ok: 'Great! Correct answer.',
        bad: 'Not quite.',
        complete: 'Complete lesson and continue',
        retry: 'Try again',
        done: 'You completed this lesson!',
        nextLesson: 'Next lesson',
        toc: 'On this page',
        focusOn: 'Focus mode',
        focusOff: 'Exit focus',
        junior: 'Junior',
        senior: 'Senior',
        hint: 'Hint',
        hintsExhausted: 'All hints revealed',
      };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="lesson-page-root"
    >
      <div className="lesson-scroll">
        <div className="lesson-breadcrumb glass-card">
          <div className="bc-left">
            <BookOpen size={16} />
            <span>{L.course}</span>
            <ChevronRight size={14} />
            <span className="bc-current">{lc.title}</span>
          </div>
          <div className="lesson-toolbar">
            <div className="empathy-toolbar-inline">
              <button
                type="button"
                className={`toolbar-btn ${empathyLevel === 'junior' ? 'emp-on' : ''}`}
                onClick={() => setEmpathyLevel('junior')}
              >
                <Baby size={16} />
                <span className="toolbar-label">{L.junior}</span>
              </button>
              <button
                type="button"
                className={`toolbar-btn ${empathyLevel === 'senior' ? 'emp-on' : ''}`}
                onClick={() => setEmpathyLevel('senior')}
              >
                <Briefcase size={16} />
                <span className="toolbar-label">{L.senior}</span>
              </button>
            </div>
            <button type="button" className="toolbar-btn" onClick={onToggleFocus} title={focusMode ? L.focusOff : L.focusOn}>
              <Scan size={18} />
              <span className="toolbar-label">{focusMode ? L.focusOff : L.focusOn}</span>
            </button>
          </div>
        </div>

        <div className="lesson-layout">
          <div className="lesson-main-col">
            <div className="content-header card animate-fade-in">
              <span className="difficulty-badge">{lesson.difficulty.toUpperCase()}</span>
              <h1 className="lesson-title">{lc.title}</h1>
              <p className="description">{lc.description}</p>
            </div>

            <div className="visual-stack">
              <VisualConceptMap data={conceptMap} language={language} />
              <CurriculumChainMap language={language} />
            </div>

            <LessonNotes lessonId={lesson.id} language={language} />

            <div className="article-wrapper card">
              <ArticleBody sections={sections} language={language} />
            </div>

            <div className="interactive-section">
              {!showQuiz ? (
                <button className="btn-quiz-start" type="button" onClick={() => { setHintLevel(0); setShowQuiz(true); }}>
                  <HelpCircle size={20} />
                  {L.quiz}
                </button>
              ) : (
                <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="quiz-card card">
                  <h3 className="quiz-q-text">{lc.quiz[0].question}</h3>
                  <div className="hint-controls">
                    <button
                      type="button"
                      className="hint-btn"
                      onClick={() => setHintLevel((h) => Math.min(3, h + 1))}
                      disabled={hintLevel >= 3 || isQuizCorrect === true}
                    >
                      <Lightbulb size={16} />
                      {L.hint} ({hintLevel}/3)
                    </button>
                    {hintLevel >= 3 && <span className="hint-muted">{L.hintsExhausted}</span>}
                  </div>
                  {hintLevel > 0 && (
                    <div className="hint-box">
                      {quizHints.slice(0, hintLevel).map((text, hi) => (
                        <p key={hi} className="hint-line">
                          <strong>{hi + 1}.</strong> {text}
                        </p>
                      ))}
                    </div>
                  )}
                  <div className="options">
                    {lc.quiz[0].options.map((option, idx) => (
                      <button
                        key={idx}
                        type="button"
                        className={`option-btn ${selectedAnswer === idx ? 'selected' : ''}`}
                        onClick={() => setSelectedAnswer(idx)}
                        disabled={isQuizCorrect === true}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                  <div className="quiz-actions">
                    {isQuizCorrect === null ? (
                      <button className="btn-primary quiz-submit-btn" type="button" onClick={handleQuizSubmit} disabled={selectedAnswer === null}>
                        {L.check}
                      </button>
                    ) : (
                      <div className={`quiz-feedback ${isQuizCorrect ? 'success' : 'error'}`}>
                        <p className="feedback-status">{isQuizCorrect ? L.ok : L.bad}</p>
                        <p className="explanation">{lc.quiz[0].explanation}</p>
                        <div className="feedback-btns">
                          {isQuizCorrect && (
                            <button className="btn-primary" type="button" onClick={handleComplete}>
                              {L.complete}
                              <ArrowRight size={18} />
                            </button>
                          )}
                          {!isQuizCorrect && (
                            <button
                              type="button"
                              className="btn-secondary"
                              onClick={() => {
                                setIsQuizCorrect(null);
                                setSelectedAnswer(null);
                                setHintLevel(0);
                              }}
                            >
                              {L.retry}
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </div>

            {isCompleted && !showQuiz && (
              <div className="completed-badge card">
                <CheckCircle size={32} />
                <div className="completed-info">
                  <h3>{L.done}</h3>
                  <button className="btn-primary" type="button" onClick={onNext}>
                    {L.nextLesson}
                  </button>
                </div>
              </div>
            )}

            <div className="lesson-next-footer">
              <button type="button" className="btn-next-lesson" onClick={onNext}>
                {language === 'tr' ? 'Sonraki konu' : 'Next topic'}
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          {headings.length > 0 && (
            <nav className="lesson-toc glass-card" aria-label={L.toc}>
              <div className="toc-title">
                <ListTree size={16} />
                {L.toc}
              </div>
              <ul>
                {headings.map((h) => (
                  <li key={h.id}>
                    <button type="button" className="toc-link" onClick={() => document.getElementById(h.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}>
                      {h.text}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      </div>

      <style>{`
        .lesson-page-root {
          min-height: 100%;
          background-color: var(--bg-primary);
        }
        .lesson-scroll {
          padding: 1.5rem 1rem 4rem;
          max-width: 1200px;
          margin: 0 auto;
        }
        .lesson-breadcrumb {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.75rem 1.25rem;
          margin-bottom: 2rem;
          font-size: 0.9rem;
        }
        .bc-left {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--text-secondary);
        }
        .bc-current {
          color: var(--text-primary);
          font-weight: 700;
        }
        .lesson-toolbar {
          display: flex;
          gap: 0.75rem;
          align-items: center;
        }
        .empathy-toolbar-inline {
          display: flex;
          background: var(--bg-tertiary);
          padding: 0.25rem;
          border-radius: 10px;
          gap: 0.25rem;
        }
        .toolbar-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 0.85rem;
          border-radius: 8px;
          color: var(--text-secondary);
          font-size: 0.85rem;
          font-weight: 600;
          transition: all 0.2s ease;
        }
        .toolbar-btn:hover {
          color: var(--text-primary);
          background: rgba(0,0,0,0.05);
        }
        .toolbar-btn.emp-on {
          background: var(--bg-secondary);
          color: var(--accent-primary);
          box-shadow: 0 2px 8px rgba(0,0,0,0.05);
        }
        @media (max-width: 640px) {
          .toolbar-label { display: none; }
        }
        .lesson-layout {
          display: flex;
          gap: 2rem;
          align-items: flex-start;
        }
        .lesson-main-col {
          flex: 1;
          min-width: 0;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        .lesson-toc {
          position: sticky;
          top: 2rem;
          width: 240px;
          flex-shrink: 0;
          padding: 1.25rem;
          max-height: calc(100vh - 4rem);
          overflow-y: auto;
        }
        @media (max-width: 1024px) {
          .lesson-toc { display: none; }
        }
        .toc-title {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-weight: 700;
          margin-bottom: 1rem;
          color: var(--text-primary);
          text-transform: uppercase;
          font-size: 0.75rem;
          letter-spacing: 0.05em;
        }
        .toc-link {
          display: block;
          width: 100%;
          text-align: left;
          padding: 0.5rem 0;
          color: var(--text-secondary);
          font-size: 0.9rem;
          transition: color 0.2s;
        }
        .toc-link:hover { color: var(--accent-primary); }
        
        .card {
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          border-radius: 1rem;
          padding: 2rem;
          box-shadow: var(--shadow);
        }
        .content-header .lesson-title {
          font-size: 2.75rem;
          margin: 0.75rem 0 1.25rem;
          font-weight: 800;
        }
        .difficulty-badge {
          background: var(--bg-tertiary);
          color: var(--text-secondary);
          padding: 0.35rem 0.85rem;
          border-radius: 2rem;
          font-size: 0.75rem;
          font-weight: 800;
          letter-spacing: 0.05em;
        }
        .description {
          font-size: 1.4rem;
          color: var(--text-secondary);
          line-height: 1.7;
          margin-bottom: 1.5rem;
        }
        .visual-stack {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        .btn-quiz-start {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          width: 100%;
          padding: 1.25rem;
          background: var(--bg-secondary);
          border: 2px dashed var(--accent-primary);
          border-radius: 1rem;
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--accent-primary);
          transition: all 0.2s;
        }
        .btn-quiz-start:hover {
          background: rgba(79, 70, 229, 0.05);
          transform: translateY(-2px);
        }
        .quiz-q-text { margin-bottom: 2rem; font-size: 1.6rem; font-weight: 700; color: var(--text-primary); }
        .options { display: flex; flex-direction: column; gap: 1rem; margin: 1.5rem 0; }
        .option-btn {
          padding: 1.5rem;
          border: 2px solid var(--border-color);
          border-radius: 1rem;
          text-align: left;
          background: var(--bg-secondary);
          color: var(--text-primary);
          font-size: 1.25rem;
          font-weight: 600;
          transition: all 0.2s;
          width: 100%;
        }
        .option-btn:hover:not(:disabled) {
          border-color: var(--accent-primary);
          background: var(--bg-tertiary);
        }
        .option-btn.selected {
          border-color: var(--accent-primary);
          background: rgba(79, 70, 229, 0.05);
          color: var(--accent-primary);
        }
        .quiz-feedback { padding: 1.5rem; border-radius: 0.75rem; }
        .quiz-feedback.success { background: rgba(16, 185, 129, 0.15); color: #10b981; border: 1px solid rgba(16, 185, 129, 0.3); }
        .quiz-feedback.error { background: rgba(239, 68, 68, 0.15); color: #ef4444; border: 1px solid rgba(239, 68, 68, 0.3); }
        [data-theme='dark'] .quiz-feedback.success { color: #34d399; }
        [data-theme='dark'] .quiz-feedback.error { color: #f87171; }
        .feedback-status { font-weight: 800; font-size: 1.1rem; margin-bottom: 0.5rem; }
        .feedback-btns { display: flex; gap: 1rem; margin-top: 1.5rem; }
        
        .completed-badge {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          background: linear-gradient(135deg, #10b981, #059669);
          color: white;
          border: none;
        }
        .completed-info h3 { color: white; margin-bottom: 0.5rem; }
        .completed-info .btn-primary { background: white; color: #059669; }

        .btn-next-lesson {
          display: inline-flex;
          align-items: center;
          gap: 0.75rem;
          background: var(--accent-primary);
          color: white;
          font-weight: 800;
          padding: 1.25rem 2.5rem;
          border-radius: 1rem;
          font-size: 1.1rem;
          box-shadow: 0 10px 15px -3px rgba(79, 70, 229, 0.4);
        }
        .btn-next-lesson:hover { transform: scale(1.02); filter: brightness(1.1); }
      `}</style>
    </motion.div>
  );
};
