import React, { createContext, useContext, useEffect, useState } from 'react';

export type EmpathyLevel = 'junior' | 'senior';

interface EmpathyContextValue {
  level: EmpathyLevel;
  setLevel: (l: EmpathyLevel) => void;
  toggleLevel: () => void;
}

const EmpathyContext = createContext<EmpathyContextValue | undefined>(undefined);

export function useEmpathyOptional(): EmpathyContextValue | null {
  return useContext(EmpathyContext) ?? null;
}

const STORAGE_KEY = 'rms_empathy_level';

export const EmpathyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [level, setLevel] = useState<EmpathyLevel>(() => {
    const s = localStorage.getItem(STORAGE_KEY);
    return s === 'senior' || s === 'junior' ? s : 'junior';
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, level);
  }, [level]);

  const toggleLevel = () => setLevel((p) => (p === 'junior' ? 'senior' : 'junior'));

  return (
    <EmpathyContext.Provider value={{ level, setLevel, toggleLevel }}>
      {children}
    </EmpathyContext.Provider>
  );
};

export function useEmpathy(): EmpathyContextValue {
  const ctx = useContext(EmpathyContext);
  if (!ctx) throw new Error('useEmpathy must be used within EmpathyProvider');
  return ctx;
}
