import React from 'react';
import { motion } from 'framer-motion';
import type { ConceptMapData, ConceptNode } from '../data/visualMaps';
import type { Language } from '../types';
import { conceptMapTitle, conceptNodeLabel } from '../data/visualMaps';

interface VisualConceptMapProps {
  data: ConceptMapData;
  language: Language;
}

function nodeRadius(n: ConceptNode): number {
  return n.r ?? 36;
}

export const VisualConceptMap: React.FC<VisualConceptMapProps> = ({ data, language }) => {
  const title = conceptMapTitle(data, language);

  return (
    <section className="vmap-wrap glass-card" aria-label={title}>
      <h3 className="vmap-title">{title}</h3>
      <div className="vmap-svg-box">
        <svg viewBox={data.viewBox} className="vmap-svg" preserveAspectRatio="xMidYMid meet">
          <defs>
            <linearGradient id="vmap-line" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.85" />
            </linearGradient>
            <filter id="vmap-glow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="4" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {data.connections.map((conn, i) => {
            const from = data.nodes.find((c) => c.id === conn.from)!;
            const to = data.nodes.find((c) => c.id === conn.to)!;
            return (
              <line
                key={i}
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke="url(#vmap-line)"
                strokeWidth="3"
                strokeLinecap="round"
                opacity="0.75"
              />
            );
          })}
          {data.nodes.map((concept) => {
            const r = nodeRadius(concept);
            const label = conceptNodeLabel(concept, language);
            const fill = concept.color;
            const useDark = concept.darkText;
            return (
              <motion.g key={concept.id} whileHover={{ scale: 1.06 }} style={{ transformOrigin: `${concept.x}px ${concept.y}px` }}>
                <circle cx={concept.x} cy={concept.y} r={r + 6} fill={fill} opacity="0.18" />
                <circle cx={concept.x} cy={concept.y} r={r} fill={fill} filter="url(#vmap-glow)" stroke="rgba(255,255,255,0.35)" strokeWidth="2" />
                <text
                  x={concept.x}
                  y={concept.y + 4}
                  textAnchor="middle"
                  fill={useDark ? '#1e1b2e' : '#ffffff'}
                  fontSize="11"
                  fontWeight="800"
                  fontFamily="var(--font-main), Nunito, sans-serif"
                  style={{ textShadow: useDark ? 'none' : '0 1px 2px rgba(0,0,0,0.25)' }}
                >
                  {label.length > 14 ? `${label.slice(0, 12)}…` : label}
                </text>
              </motion.g>
            );
          })}
        </svg>
      </div>
      <style>{`
        .vmap-wrap {
          width: 100%;
          max-width: 640px;
          margin: 0 auto 1.25rem;
          padding: 0.75rem 1rem 1rem;
          border-radius: 1.1rem;
          border: 1px solid var(--border-color);
          background: linear-gradient(145deg, var(--card-bg), var(--bg-tertiary));
        }
        .vmap-title {
          font-size: 0.95rem;
          font-weight: 800;
          margin: 0 0 0.5rem;
          letter-spacing: 0.02em;
          background: linear-gradient(90deg, var(--accent-primary), var(--accent-secondary));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .vmap-svg-box {
          width: 100%;
          height: min(220px, 42vw);
          min-height: 160px;
        }
        .vmap-svg {
          width: 100%;
          height: 100%;
          display: block;
        }
      `}</style>
    </section>
  );
};
