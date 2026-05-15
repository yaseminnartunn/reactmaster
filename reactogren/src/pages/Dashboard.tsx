import React from 'react';
import { useApp } from '../context/AppContext';
import { motion } from 'framer-motion';
import { Rocket, Trophy, BookOpen, Code, Zap, Star, Target, ShieldCheck } from 'lucide-react';
import { VisualConceptMap } from '../components/VisualConceptMap';
import { CurriculumChainMap } from '../components/CurriculumChainMap';
import { getConceptMapBySlug } from '../data/visualMaps';
import { Flashcard } from '../components/Flashcard';

export const Dashboard: React.FC<{ onStart: () => void; onPickProject: (id: string) => void }> = ({ onStart, onPickProject }) => {
  const { language, progress } = useApp();

  const stats = [
    { icon: <BookOpen />, label: language === 'tr' ? 'Dersler' : 'Lessons', value: progress.completedLessons.length },
    { icon: <Trophy />, label: 'XP', value: progress.points },
    { icon: <Star />, label: language === 'tr' ? 'Rozetler' : 'Badges', value: progress.badges.length },
  ];

  const projects = [
    { 
      id: 'p1', 
      title: language === 'tr' ? 'Dijital Kartvizit' : 'Digital Business Card', 
      icon: '📇', 
      desc: language === 'tr' ? 'Bileşenler ve Props ile ilk projen' : 'Your first project with Components & Props',
      color: '#4f46e5'
    },
    { 
      id: 'p2', 
      title: language === 'tr' ? 'Renk Laboratuvarı' : 'Color Lab', 
      icon: '🧪', 
      desc: language === 'tr' ? 'State ve Event yönetimi ile interaktif lab' : 'Interactive lab with State & Events',
      color: '#10b981'
    }
  ];

  const features = [
// ... (rest of the features remain same)
    { 
      icon: <Code />, 
      title: language === 'tr' ? 'Canlı Kod Editörü' : 'Live Code Editor',
      desc: language === 'tr' ? 'Tarayıcı içinde yaz, anında gör' : 'Write in browser, see instantly',
      tag: language === 'tr' ? 'Öğrenme Hızı' : 'Learning Speed'
    },
    { 
      icon: <Zap />, 
      title: language === 'tr' ? 'Mini Görevler' : 'Mini Tasks',
      desc: language === 'tr' ? 'Konuyu oku, küçük meydan okumayı çöz' : 'Read topic, solve small challenge',
      tag: language === 'tr' ? 'Aktif Öğrenme' : 'Active Learning'
    },
    { 
      icon: <Target />, 
      title: language === 'tr' ? 'Görsel Kavram Haritası' : 'Visual Concept Map',
      desc: language === 'tr' ? 'Konular arasındaki bağı göster' : 'Show connection between topics',
      tag: language === 'tr' ? 'Büyük Resim' : 'Big Picture'
    }
  ];

  return (
    <div className="dashboard-container">
      <section className="hero">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="hero-content"
        >
          <h1>{language === 'tr' ? 'React Yolculuğuna' : 'Your React Journey'} <span className="gradient-text">{language === 'tr' ? 'Hoş Geldin!' : 'Starts Here!'}</span></h1>
          <p>{language === 'tr' ? 'Modern web teknolojilerini eğlenceli ve etkileşimli bir şekilde öğren.' : 'Learn modern web technologies in a fun and interactive way.'}</p>
          <button className="btn-primary hero-btn" onClick={onStart}>
            <Rocket size={20} />
            {language === 'tr' ? 'Öğrenmeye Başla' : 'Start Learning'}
          </button>
        </motion.div>
      </section>

      <section className="stats-grid">
        {stats.map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="stat-card glass-card"
          >
            <div className="stat-icon">{stat.icon}</div>
            <div className="stat-info">
              <h3>{stat.value}</h3>
              <p>{stat.label}</p>
            </div>
          </motion.div>
        ))}
      </section>

      <section className="projects-section">
        <div className="section-header">
          <h2>{language === 'tr' ? 'Mini Uygulama Projeleri' : 'Mini App Projects'}</h2>
          <p>{language === 'tr' ? 'Öğrendiklerini pratiğe dök.' : 'Put what you learned into practice.'}</p>
        </div>
        <div className="projects-grid">
          {projects.map((proj, i) => (
            <motion.div 
              key={proj.id}
              whileHover={{ y: -8 }}
              className="project-dash-card glass-card"
              onClick={() => onPickProject(proj.id)}
            >
              <div className="proj-dash-icon" style={{ background: proj.color }}>{proj.icon}</div>
              <div className="proj-dash-content">
                <h3>{proj.title}</h3>
                <p>{proj.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="progress-section">
        <div className="section-header">
          <h2>{language === 'tr' ? 'Kazanımların' : 'Achievements'}</h2>
        </div>
        <div className="badges-grid">
          {['beginner', 'explorer', 'practitioner', 'master'].map((badge) => {
            const isEarned = progress.badges.includes(badge);
            return (
              <div key={badge} className={`badge-card ${isEarned ? 'earned' : 'locked'}`}>
                <ShieldCheck size={32} />
                <span>{badge.toUpperCase()}</span>
              </div>
            );
          })}
        </div>
      </section>

      <section className="concept-map-section">
        <h2>{language === 'tr' ? 'Kavram Haritası' : 'Concept Map'}</h2>
        <VisualConceptMap data={getConceptMapBySlug('overview')} language={language} />
        <div className="chain-dash-wrap">
          <CurriculumChainMap language={language} />
        </div>
      </section>

      <section className="flashcard-section">
        <h2>{language === 'tr' ? 'Hızlı Tekrar' : 'Quick Review'}</h2>
        <div className="flashcards-grid">
          <Flashcard 
            question={language === 'tr' ? 'React nedir?' : 'What is React?'} 
            answer={language === 'tr' ? 'Kullanıcı arayüzleri oluşturmak için bir kütüphane.' : 'A library for building user interfaces.'} 
          />
          <Flashcard 
            question={language === 'tr' ? 'Virtual DOM nedir?' : 'What is Virtual DOM?'} 
            answer={language === 'tr' ? 'DOM\'un bellekte tutulan hafif bir kopyası.' : 'A lightweight copy of the DOM kept in memory.'} 
          />
        </div>
      </section>

      <section className="features-section">
        <h2>{language === 'tr' ? 'Öğrenme Deneyimi' : 'Learning Experience'}</h2>
        <div className="features-grid">
          {features.map((feat, i) => (
            <div key={i} className="feature-card glass-card">
              <div className="feat-icon">{feat.icon}</div>
              <h3>{feat.title}</h3>
              <p>{feat.desc}</p>
              <span className="feat-tag">{feat.tag}</span>
            </div>
          ))}
        </div>
      </section>

      <style>{`
        .dashboard-container {
          padding: 2rem;
          max-width: 1100px;
          margin: 0 auto;
        }
        .hero {
          text-align: center;
          padding: 4rem 0;
        }
        .hero h1 {
          font-size: 2.2rem;
          margin-bottom: 1rem;
        }
        .hero p {
          font-size: 1rem;
          color: var(--text-secondary);
          margin-bottom: 2.5rem;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
        }
        .hero-btn {
          font-size: 0.95rem;
          padding: 0.75rem 1.75rem;
          display: inline-flex;
          align-items: center;
          gap: 0.75rem;
        }
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
          margin-bottom: 4rem;
        }
        .stat-card {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          padding: 1.5rem;
        }
        .stat-icon {
          width: 50px;
          height: 50px;
          background: var(--bg-tertiary);
          border-radius: 12px;
          display: grid;
          place-items: center;
          color: var(--accent-primary);
        }
        .stat-info h3 { font-size: 1.25rem; }
        .stat-info p { color: var(--text-secondary); font-size: 0.82rem; }

        .projects-section { margin-bottom: 4rem; }
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1.5rem;
        }
        .project-dash-card {
          display: flex;
          align-items: center;
          gap: 1.25rem;
          padding: 1.5rem;
          cursor: pointer;
          border: 1px solid var(--border-color);
        }
        .proj-dash-icon {
          width: 60px;
          height: 60px;
          border-radius: 1rem;
          display: grid;
          place-items: center;
          font-size: 1.5rem;
          flex-shrink: 0;
        }
        .proj-dash-content h3 { font-size: 1.1rem; margin-bottom: 0.25rem; }
        .proj-dash-content p { font-size: 0.85rem; color: var(--text-secondary); line-height: 1.4; }

        .progress-section { margin-bottom: 4rem; }
        .section-header { margin-bottom: 2rem; }
        .badges-grid {
          display: flex;
          gap: 1.5rem;
          margin-bottom: 4rem;
          justify-content: center;
          flex-wrap: wrap;
        }
        .badge-card {
          width: 120px;
          height: 120px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          border-radius: 1rem;
          background: var(--bg-tertiary);
          border: 1px solid var(--border-color);
          transition: all 0.3s ease;
        }
        .badge-card.earned {
          background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
          color: white;
          border: none;
          box-shadow: 0 10px 24px -6px rgba(79, 70, 229, 0.45);
        }
        .badge-card.locked {
          opacity: 0.3;
          filter: grayscale(1);
        }
        .badge-card span { font-size: 0.7rem; font-weight: 700; }

        .concept-map-section, .flashcard-section { margin-bottom: 4rem; text-align: center; }
        .chain-dash-wrap {
          display: flex;
          justify-content: center;
          margin-top: 1rem;
        }
        .flashcards-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.5rem;
        }

        .features-section h2 { margin-bottom: 2rem; text-align: center; }
        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1.5rem;
        }
        .feature-card {
          padding: 2rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
          transition: transform 0.3s ease;
        }
        .feature-card:hover { transform: translateY(-5px); }
        .feat-icon { color: var(--accent-primary); }
        .feat-tag {
          align-self: flex-start;
          background: var(--bg-tertiary);
          padding: 0.25rem 0.75rem;
          border-radius: 1rem;
          font-size: 0.75rem;
          font-weight: 600;
        }

        @media (max-width: 768px) {
          .hero h1 { font-size: 1.75rem; }
          .stats-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
};
