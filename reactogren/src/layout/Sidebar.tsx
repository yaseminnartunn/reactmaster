import React from 'react';
import { useApp } from '../context/AppContext';
import type { Lesson } from '../types';
import { CheckCircle2, Circle, Trophy, AlertCircle } from 'lucide-react';

interface SidebarProps {
  lessons: Lesson[];
  currentLessonId: string;
  onSelectLesson: (id: string) => void;
  isOpen: boolean;
  onFinalExam: () => void;
  onErrorLibrary: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  lessons, 
  currentLessonId, 
  onSelectLesson, 
  isOpen, 
  onFinalExam,
  onErrorLibrary 
}) => {
  const { language, progress } = useApp();

  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
      <div className="sidebar-header">
        <h3>{language === 'tr' ? 'Müfredat' : 'Curriculum'}</h3>
        <p>{progress.completedLessons.length} / {lessons.length} {language === 'tr' ? 'Tamamlandı' : 'Completed'}</p>
      </div>
      
      <div className="lessons-list">
        {lessons.map((lesson, index) => {
          const isCompleted = progress.completedLessons.includes(lesson.id);
          const isActive = currentLessonId === lesson.id;

          return (
            <button
              key={lesson.id}
              type="button"
              className={`lesson-item ${isActive ? 'active' : ''}`}
              onClick={() => onSelectLesson(lesson.id)}
            >
              <div className="status-icon">
                {isCompleted ? <CheckCircle2 size={18} color="#10b981" /> : isActive ? <Circle size={18} color="var(--accent-primary)" /> : <Circle size={18} color="var(--text-secondary)" />}
              </div>
              <div className="lesson-info">
                <span className="lesson-number">{index + 1}.</span>
                <span className="lesson-title">{lesson[language].title}</span>
              </div>
            </button>
          );
        })}

        <div className="sidebar-extra-tools" style={{ marginTop: '2rem', borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
          <button 
            type="button" 
            className="lesson-item final-exam-item"
            onClick={onFinalExam}
            style={{ background: 'linear-gradient(135deg, #f59e0b, #d97706)', color: 'white', border: 'none', marginBottom: '0.5rem' }}
          >
            <div className="status-icon">
              <Trophy size={18} />
            </div>
            <div className="lesson-info">
              <span className="lesson-title">{language === 'tr' ? 'Final Sınavı' : 'Final Exam'}</span>
            </div>
          </button>

          <button 
            type="button" 
            className="lesson-item error-lib-item"
            onClick={onErrorLibrary}
            style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', border: '1px solid #ef4444' }}
          >
            <div className="status-icon">
              <AlertCircle size={18} />
            </div>
            <div className="lesson-info">
              <span className="lesson-title">{language === 'tr' ? 'Hata Kütüphanesi' : 'Error Library'}</span>
            </div>
          </button>
        </div>
      </div>

      <style>{`
        .sidebar {
          width: 300px;
          height: calc(100vh - 120px);
          overflow-y: auto;
          padding: 1rem;
          background: var(--bg-secondary);
          border-right: 1px solid var(--border-color);
          transition: all 0.3s ease;
        }
        .sidebar-header {
          padding: 1rem;
          border-bottom: 1px solid var(--border-color);
          margin-bottom: 1rem;
        }
        .sidebar-header h3 {
          font-size: 1.1rem;
          margin-bottom: 0.25rem;
        }
        .sidebar-header p {
          font-size: 0.8rem;
          color: var(--text-secondary);
        }
        .lessons-list {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .lesson-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.75rem 1rem;
          border-radius: 0.75rem;
          text-align: left;
          transition: all 0.2s ease;
          width: 100%;
          color: var(--text-primary);
        }
        .lesson-item:hover {
          background: var(--bg-tertiary);
        }
        .lesson-item.active {
          background: var(--bg-tertiary);
          border-left: 4px solid var(--accent-primary);
        }
        .lesson-info {
          display: flex;
          gap: 0.5rem;
          font-size: 0.9rem;
          font-weight: 500;
        }
        .lesson-number {
          color: var(--text-secondary);
          min-width: 20px;
        }
        
        @media (max-width: 768px) {
          .sidebar {
            position: fixed;
            left: -300px;
            top: 80px;
            height: calc(100vh - 80px);
            z-index: 90;
          }
          .sidebar.open {
            left: 0;
          }
        }
      `}</style>
    </aside>
  );
};
