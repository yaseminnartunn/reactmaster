import React, { useCallback, useEffect, useState } from 'react';
import { AppProvider } from './context/AppContext';
import { EmpathyProvider } from './context/EmpathyContext';
import { Header } from './layout/Header';
import { Sidebar } from './layout/Sidebar';
import { Dashboard } from './pages/Dashboard';
import { LessonPage } from './pages/LessonPage';
import { FinalExamPage } from './pages/FinalExamPage';
import { ErrorLibraryPage } from './pages/ErrorLibraryPage';
import { lessons } from './data/lessons';
import { AnimatePresence } from 'framer-motion';

const MainApp: React.FC = () => {
  const [currentView, setCurrentView] = useState<'dashboard' | 'lesson' | 'finalExam' | 'errorLibrary'>('dashboard');
  const [currentLessonId, setCurrentLessonId] = useState<string>(lessons[0].id);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [readingProgress, setReadingProgress] = useState(0);
  const [focusMode, setFocusMode] = useState(false);

  const currentLesson = lessons.find((l) => l.id === currentLessonId) || lessons[0];

  const handleNextLesson = () => {
    const currentIndex = lessons.findIndex((l) => l.id === currentLessonId);
    if (currentIndex < lessons.length - 1) {
      setCurrentLessonId(lessons[currentIndex + 1].id);
    } else {
      setCurrentView('dashboard');
    }
  };

  const handlePickLesson = useCallback((id: string) => {
    setCurrentLessonId(id);
    setCurrentView('lesson');
    setIsSidebarOpen(false);
  }, []);

  const setReading = useCallback((pct: number) => {
    setReadingProgress(pct);
  }, []);

  useEffect(() => {
    if (currentView === 'dashboard' || currentView === 'finalExam' || currentView === 'errorLibrary') {
      setReadingProgress(0);
      setFocusMode(false);
    }
  }, [currentView]);

  return (
    <div className="app-layout">
      <Header
        onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        isSidebarOpen={isSidebarOpen}
        lessons={lessons}
        onPickLesson={handlePickLesson}
        lessonView={currentView === 'lesson'}
        readingProgress={readingProgress}
        totalLessons={lessons.length}
        onDashboard={() => setCurrentView('dashboard')}
        onErrorLibrary={() => setCurrentView('errorLibrary')}
      />

      <div className={`main-wrapper ${focusMode ? 'focus-read' : ''}`}>
        <Sidebar
          lessons={lessons}
          currentLessonId={currentLessonId}
          onSelectLesson={handlePickLesson}
          isOpen={isSidebarOpen}
          onFinalExam={() => { setCurrentView('finalExam'); setIsSidebarOpen(false); }}
          onErrorLibrary={() => { setCurrentView('errorLibrary'); setIsSidebarOpen(false); }}
        />

        <main className="content-area">
          <AnimatePresence mode="wait">
            {currentView === 'dashboard' ? (
              <Dashboard
                key="dashboard"
                onStart={() => {
                  setCurrentView('lesson');
                  setCurrentLessonId(lessons[0].id);
                }}
                onPickProject={(id) => {
                  setCurrentView('lesson');
                  setCurrentLessonId(id);
                }}
              />
            ) : currentView === 'lesson' ? (
              <LessonPage
                key={currentLessonId}
                lesson={currentLesson}
                onNext={handleNextLesson}
                onReadingProgress={setReading}
                focusMode={focusMode}
                onToggleFocus={() => setFocusMode((f) => !f)}
              />
            ) : currentView === 'finalExam' ? (
              <FinalExamPage key="finalExam" onHome={() => setCurrentView('dashboard')} />
            ) : (
              <ErrorLibraryPage key="errorLibrary" />
            )}
          </AnimatePresence>
        </main>
      </div>

      <footer className="app-footer">
        <div className="container">
          <p>© 2026 ReactMaster Academy - Final Projesi</p>
          <div className="footer-links">
            <span>Built with ❤️ and React</span>
          </div>
        </div>
      </footer>

      <style>{`
        .app-layout {
          display: flex;
          flex-direction: column;
          min-height: 100vh;
        }
        .main-wrapper {
          display: flex;
          flex: 1;
        }
        .content-area {
          flex: 1;
          overflow-y: auto;
          background: var(--bg-primary);
        }
        .app-footer {
          padding: 2rem;
          border-top: 1px solid var(--border-color);
          text-align: center;
          color: var(--text-secondary);
          font-size: 0.9rem;
        }
        .footer-links {
          margin-top: 0.5rem;
          display: flex;
          justify-content: center;
          gap: 1.5rem;
        }
        .main-wrapper.focus-read .sidebar {
          display: none;
        }
        .main-wrapper.focus-read .content-area {
          max-width: 960px;
          margin: 0 auto;
        }
        @media (max-width: 768px) {
          .main-wrapper {
            flex-direction: column;
          }
        }
      `}</style>
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <EmpathyProvider>
        <MainApp />
      </EmpathyProvider>
    </AppProvider>
  );
}
