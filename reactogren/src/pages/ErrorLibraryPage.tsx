import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, AlertCircle, ChevronDown, ChevronUp, BookOpen } from 'lucide-react';
import { reactErrors } from '../data/reactErrors';
import { useApp } from '../context/AppContext';

export const ErrorLibraryPage: React.FC = () => {
  const { language } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const L = language === 'tr' ? {
    title: 'Hata Kütüphanesi',
    subtitle: 'En sık karşılaşılan React hataları ve çözümleri',
    search: 'Hata ara...',
    why: 'Neden çıktı?',
    meaning: 'Ne anlama geliyor?',
    fix: 'Nasıl düzeltilir?'
  } : {
    title: 'Error Library',
    subtitle: 'Common React errors and their solutions',
    search: 'Search errors...',
    why: 'Why did it happen?',
    meaning: 'What does it mean?',
    fix: 'How to fix it?'
  };

  const filteredErrors = reactErrors.filter(e => 
    e.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.tr.meaning.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="error-lib-container container">
      <div className="lib-header text-center">
        <h1 className="gradient-text">{L.title}</h1>
        <p>{L.subtitle}</p>
      </div>

      <div className="search-box card">
        <Search size={20} className="search-icon" />
        <input 
          type="text" 
          placeholder={L.search}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="error-list">
        {filteredErrors.map((err) => (
          <div key={err.id} className={`error-item card ${expandedId === err.id ? 'expanded' : ''}`}>
            <div className="error-item-header" onClick={() => setExpandedId(expandedId === err.id ? null : err.id)}>
              <div className="error-title-wrap">
                <AlertCircle size={20} className="error-icon" />
                <h3>{err.title}</h3>
              </div>
              {expandedId === err.id ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </div>

            <AnimatePresence>
              {expandedId === err.id && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="error-details"
                >
                  <div className="detail-section">
                    <h4>{L.why}</h4>
                    <p>{err[language].why}</p>
                  </div>
                  <div className="detail-section">
                    <h4>{L.meaning}</h4>
                    <p>{err[language].meaning}</p>
                  </div>
                  <div className="detail-section fix-section">
                    <h4>{L.fix}</h4>
                    <p>{err[language].fix}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>

      <style>{`
        .error-lib-container { padding: 3rem 1rem; max-width: 900px; margin: 0 auto; }
        .lib-header { margin-bottom: 3rem; }
        .lib-header h1 { font-size: 2.5rem; margin-bottom: 0.5rem; }
        .search-box { display: flex; align-items: center; gap: 1rem; padding: 1rem 1.5rem; margin-bottom: 2rem; border-radius: 1rem; }
        .search-icon { color: var(--text-secondary); }
        .search-box input { border: none; background: none; font-size: 1.1rem; width: 100%; outline: none; color: var(--text-primary); }
        .error-list { display: flex; flex-direction: column; gap: 1rem; }
        .error-item { padding: 0; overflow: hidden; cursor: pointer; transition: all 0.2s; }
        .error-item-header { padding: 1.5rem; display: flex; align-items: center; justify-content: space-between; }
        .error-title-wrap { display: flex; align-items: center; gap: 1rem; }
        .error-icon { color: #ef4444; }
        .error-details { padding: 0 1.5rem 1.5rem; border-top: 1px solid var(--border-color); }
        .detail-section { margin-top: 1.5rem; }
        .detail-section h4 { font-size: 0.85rem; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-secondary); margin-bottom: 0.5rem; }
        .detail-section p { font-size: 1.05rem; line-height: 1.5; }
        .fix-section { background: rgba(16, 185, 129, 0.05); padding: 1rem; border-radius: 0.5rem; border-left: 4px solid #10b981; }
        .fix-section h4 { color: #059669; }
      `}</style>
    </div>
  );
};
