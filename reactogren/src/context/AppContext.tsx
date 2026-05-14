import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Language, UserProgress } from '../types';

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  progress: UserProgress;
  completeLesson: (lessonId: string) => void;
  addPoints: (amount: number) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('language');
    return (saved as Language) || 'tr';
  });

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('theme');
    return (saved as 'light' | 'dark') || 'dark';
  });

  const [progress, setProgress] = useState<UserProgress>(() => {
    const saved = localStorage.getItem('userProgress');
    return saved ? JSON.parse(saved) : { completedLessons: [], badges: [], points: 0 };
  });

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem('theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('userProgress', JSON.stringify(progress));
  }, [progress]);

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  const completeLesson = (lessonId: string) => {
    if (!progress.completedLessons.includes(lessonId)) {
      const newCompleted = [...progress.completedLessons, lessonId];
      const newBadges = [...progress.badges];
      
      if (newCompleted.length === 1 && !newBadges.includes('beginner')) {
        newBadges.push('beginner');
      } else if (newCompleted.length === 5 && !newBadges.includes('explorer')) {
        newBadges.push('explorer');
      } else if (newCompleted.length === 10 && !newBadges.includes('practitioner')) {
        newBadges.push('practitioner');
      } else if (newCompleted.length === 20 && !newBadges.includes('master')) {
        newBadges.push('master');
      }

      setProgress(prev => ({
        ...prev,
        completedLessons: newCompleted,
        badges: newBadges,
        points: prev.points + 50
      }));

      if (newBadges.length > progress.badges.length) {
        import('canvas-confetti').then(confetti => {
          confetti.default({ particleCount: 150, spread: 100, origin: { y: 0.5 } });
        });
      }
    }
  };

  const addPoints = (amount: number) => {
    setProgress(prev => ({ ...prev, points: prev.points + amount }));
  };

  return (
    <AppContext.Provider value={{ 
      language, setLanguage, 
      theme, toggleTheme, 
      progress, completeLesson, addPoints 
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
