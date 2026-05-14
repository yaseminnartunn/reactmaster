import React from 'react';
import { motion } from 'framer-motion';

interface CurriculumChainMapProps {
  language: 'tr' | 'en';
}

const NODES: { id: string; tr: string; en: string; color: string }[] = [
  { id: 'comp', tr: 'Bileşen', en: 'Component', color: '#38bdf8' },
  { id: 'state', tr: 'useState', en: 'useState', color: '#f472b6' },
  { id: 'fx', tr: 'useEffect', en: 'useEffect', color: '#a78bfa' },
  { id: 'ctx', tr: 'useContext', en: 'useContext', color: '#34d399' },
  { id: 'ch', tr: 'Custom Hook', en: 'Custom Hook', color: '#818cf8' },
];

export const CurriculumChainMap: React.FC<CurriculumChainMapProps> = ({ language }) => {
  const L =
    language === 'tr'
      ? {
        title: 'Konu zinciri',
        sub: 'State’ten başlayıp yan etkiler ve yeniden kullanılabilir mantığa doğru akış.',
      }
      : {
        title: 'Topic chain',
        sub: 'From local state to side effects and reusable logic.',
      };

  const w = 560;
  const h = 120;
  const xs = [40, 150, 260, 370, 480];

  return (
    <section className="chain-wrap glass-card" aria-label={L.title}>
      <h3 className="chain-title">{L.title}</h3>
      <p className="chain-sub">{L.sub}</p>
      <svg viewBox={`0 0 ${w} ${h}`} className="chain-svg" preserveAspectRatio="xMidYMid meet">
        <defs>
          <linearGradient id="chainGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f472b6" />
            <stop offset="50%" stopColor="#a78bfa" />
            <stop offset="100%" stopColor="#34d399" />
          </linearGradient>
        </defs>
        {NODES.slice(0, -1).map((_, i) => (
          <line
            key={i}
            x1={xs[i] + 28}
            y1={h / 2 + 8}
            x2={xs[i + 1] - 28}
            y2={h / 2 + 8}
            stroke="url(#chainGrad)"
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0.85"
          />
        ))}
        {NODES.map((n, i) => {
          const cx = xs[i];
          const cy = h / 2 + 8;
          const label = language === 'tr' ? n.tr : n.en;
          return (
            <motion.g key={n.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
              <circle cx={cx} cy={cy} r="30" fill={n.color} opacity="0.25" />
              <circle cx={cx} cy={cy} r="26" fill={n.color} stroke="rgba(255,255,255,0.35)" strokeWidth="2" />
              <text x={cx} y={cy + 4} textAnchor="middle" fontSize="10" fontWeight="800" fill="#1e1b2e" fontFamily="var(--font-main), sans-serif">
                {label.length > 11 ? `${label.slice(0, 10)}…` : label}
              </text>
            </motion.g>
          );
        })}
      </svg>
      <style>{`
        .chain-wrap {
          margin: 1rem 0 1.25rem;
          padding: 0.75rem 1rem 1rem;
          max-width: 640px;
        }
        .chain-title {
          font-size: 0.95rem;
          font-weight: 800;
          margin: 0 0 0.25rem;
          background: linear-gradient(90deg, var(--accent-primary), var(--accent-secondary));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .chain-sub {
          font-size: 0.8rem;
          color: var(--text-secondary);
          margin: 0 0 0.5rem;
          line-height: 1.4;
        }
        .chain-svg {
          width: 100%;
          height: 100px;
          display: block;
        }
      `}</style>
    </section>
  );
};
