import React, { useEffect, useMemo } from 'react';
import type { ArticleSection } from '../types';
import Prism from 'prismjs';
import 'prismjs/components/prism-jsx';
import 'prismjs/components/prism-tsx';
import 'prismjs/components/prism-bash';
import 'prismjs/components/prism-css';
import 'prismjs/components/prism-markup';
import 'prismjs/components/prism-javascript';
import { LiveCodePlayground } from './LiveCodePlayground';
import { CodeEmpathyBlock } from './CodeEmpathyBlock';

const W3_GREEN = '#04AA6D';

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

interface ArticleBodyProps {
  sections: ArticleSection[];
  language: 'tr' | 'en';
}

export function extractHeadings(sections: ArticleSection[]): { id: string; text: string }[] {
  const out: { id: string; text: string }[] = [];
  for (const s of sections) {
    if (s.type === 'h2') {
      const id = s.id || slugify(s.text);
      out.push({ id, text: s.text });
    }
  }
  return out;
}

export const ArticleBody: React.FC<ArticleBodyProps> = ({ sections, language }) => {
  const blocks = useMemo(() => sections, [sections]);

  useEffect(() => {
    const t = requestAnimationFrame(() => Prism.highlightAll());
    return () => cancelAnimationFrame(t);
  }, [blocks]);

  const L = language === 'tr'
    ? {
        example: 'Örnek',
        liveLab: 'Canlı örnek',
        trySelf: 'Kodla Deneyin »',
        faqTitle: 'Sık Karıştırılan Noktalar',
        realLifeTitle: 'Günlük Hayattan Bir Örnek',
      }
    : {
        example: 'Example',
        liveLab: 'Live example',
        trySelf: 'Try it Yourself »',
        faqTitle: 'Frequently Confused Points',
        realLifeTitle: 'A Real-Life Analogy',
      };

  return (
    <article className="w3-article">
      {blocks.map((s, i) => {
        switch (s.type) {
          case 'h2': {
            const id = s.id || slugify(s.text);
            return (
              <h2 key={i} id={id} className="w3-h2">
                {s.text}
              </h2>
            );
          }
          case 'h3':
            return (
              <h3 key={i} className="w3-h3">
                {s.text}
              </h3>
            );
          case 'p':
            return (
              <p key={i} className="w3-p">
                {s.text}
              </p>
            );
          case 'list':
            return s.ordered ? (
              <ol key={i} className="w3-list">
                {s.items.map((item, j) => (
                  <li key={j}>{item}</li>
                ))}
              </ol>
            ) : (
              <ul key={i} className="w3-list">
                {s.items.map((item, j) => (
                  <li key={j}>{item}</li>
                ))}
              </ul>
            );
          case 'recap':
            return (
              <section key={i} className="w3-recap">
                <h3 className="w3-recap-title">{s.title}</h3>
                <div className="w3-recap-grid">
                  {s.cards.map((c, j) => (
                    <div key={j} className="w3-recap-card">
                      <div className="w3-recap-emoji">{c.emoji}</div>
                      <div className="w3-recap-card-title">{c.title}</div>
                      <p>{c.text}</p>
                    </div>
                  ))}
                </div>
              </section>
            );
          case 'codeBlock': {
            const prismLang =
              s.lang === 'html'
                ? 'markup'
                : s.lang === 'javascript'
                  ? 'javascript'
                  : s.lang;
            return (
              <CodeEmpathyBlock
                key={i}
                code={s.code.trim()}
                prismLang={prismLang}
                language={language}
                exampleLabel={L.example}
                noteAfter={s.noteAfter}
                empathyOverrides={s.empathyOverrides}
              />
            );
          }
          case 'callout': {
            const cls =
              s.variant === 'tip' ? 'callout-tip' : s.variant === 'warn' ? 'callout-warn' : 'callout-info';
            return (
              <aside key={i} className={`w3-callout ${cls}`}>
                <strong>{s.title}</strong>
                <p>{s.text}</p>
              </aside>
            );
          }
          case 'tryIt':
            return (
              <div key={i} className="w3-example-wrap w3-try-wrap">
                <div className="w3-example-label">{L.liveLab}</div>
                <div className="w3-try-banner">
                  <span>{L.trySelf}</span>
                </div>
                <LiveCodePlayground
                  title={s.title}
                  subtitle={s.subtitle}
                  initialDocument={s.initialDocument}
                  language={language}
                />
              </div>
            );
          case 'divider':
            return <hr key={i} className="w3-divider" />;
          case 'faq':
            return (
              <div key={i} className="edu-faq-section glass-card">
                <div className="faq-header">
                  <span className="faq-icon">🤔</span>
                  <h3 className="faq-main-title">{L.faqTitle}</h3>
                </div>
                <div className="faq-list">
                  {s.items.map((item, j) => (
                    <div key={j} className="faq-item">
                      <div className="faq-q">
                        <span className="q-badge">Q</span>
                        {item.q}
                      </div>
                      <div className="faq-a">
                        <span className="a-badge">A</span>
                        {item.a}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          case 'realLife':
            return (
              <div key={i} className="edu-analogy-section glass-card">
                <div className="analogy-header">
                  <span className="analogy-icon">{s.emoji}</span>
                  <div className="analogy-meta">
                    <span className="analogy-label">{L.realLifeTitle}</span>
                    <h3 className="analogy-concept">{s.concept}</h3>
                  </div>
                </div>
                <p className="analogy-text">{s.analogy}</p>
              </div>
            );
          default:
            return null;
        }
      })}
      <style>{`
        .w3-article {
          max-width: 900px;
          font-size: 1.3rem;
          line-height: 1.8;
          color: var(--text-primary);
        }
        .w3-h2 {
          font-size: 2.2rem;
          margin: 3.5rem 0 1.5rem;
          scroll-margin-top: 100px;
          color: var(--accent-primary);
          border-bottom: 2px solid var(--border-color);
          padding-bottom: 0.75rem;
          font-weight: 800;
        }
        .w3-h3 {
          font-size: 1.7rem;
          margin: 2.5rem 0 1.25rem;
          font-weight: 700;
        }
        .w3-p {
          margin: 1.5rem 0;
          color: var(--text-primary);
          font-size: 1.3rem;
        }
        .w3-list {
          margin: 1rem 0 1.5rem 1.5rem;
        }
        .w3-list li { margin: 0.65rem 0; }
        
        .w3-recap {
          margin: 2.5rem 0;
          padding: 1.5rem;
          border-radius: 1rem;
          background: var(--bg-tertiary);
          border: 1px solid var(--border-color);
        }
        .w3-recap-title { margin-bottom: 1.25rem; font-size: 1.3rem; }
        .w3-recap-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 1.25rem;
        }
        .w3-recap-card {
          background: var(--bg-secondary);
          border-radius: 0.75rem;
          padding: 1.25rem;
          border: 1px solid var(--border-color);
          box-shadow: 0 2px 4px rgba(0,0,0,0.04);
        }
        .w3-recap-emoji { font-size: 1.8rem; margin-bottom: 0.5rem; }
        .w3-recap-card-title { font-weight: 700; margin-bottom: 0.5rem; }
        .w3-recap-card p { font-size: 0.95rem; color: var(--text-secondary); margin: 0; line-height: 1.5; }

        .edu-faq-section {
          margin: 2.5rem 0;
          padding: 1.5rem;
          border-left: 5px solid var(--accent-secondary);
          background: var(--bg-secondary);
        }
        .faq-header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1.5rem;
        }
        .faq-icon { font-size: 2rem; }
        .faq-main-title { margin: 0; font-size: 1.3rem; color: var(--accent-secondary); }
        .faq-list { display: flex; flex-direction: column; gap: 1.25rem; }
        .faq-item { background: var(--bg-tertiary); padding: 1rem; border-radius: 0.75rem; }
        .faq-q { font-weight: 700; margin-bottom: 0.75rem; display: flex; gap: 0.75rem; align-items: flex-start; font-size: 1.25rem; }
        .faq-a { color: var(--text-secondary); font-size: 1.15rem; display: flex; gap: 0.75rem; align-items: flex-start; }
        .q-badge, .a-badge { 
          flex-shrink: 0;
          width: 24px; height: 24px; 
          border-radius: 4px; 
          display: flex; align-items: center; justify-content: center; 
          font-size: 0.75rem; font-weight: 800; 
        }
        .q-badge { background: var(--accent-secondary); color: white; }
        .a-badge { background: var(--border-color); color: var(--text-secondary); }

        .edu-analogy-section {
          margin: 2.5rem 0;
          padding: 1.5rem;
          background: linear-gradient(to right, var(--bg-secondary), var(--bg-tertiary));
          border-radius: 1rem;
        }
        .analogy-header { display: flex; align-items: center; gap: 1rem; margin-bottom: 1rem; }
        .analogy-icon { font-size: 2.5rem; }
        .analogy-meta { display: flex; flex-direction: column; }
        .analogy-label { font-size: 0.75rem; font-weight: 800; text-transform: uppercase; color: var(--accent-tertiary); letter-spacing: 0.05em; }
        .analogy-concept { margin: 0; font-size: 1.5rem; font-weight: 700; }
        .analogy-text { font-style: italic; color: var(--text-secondary); margin: 0; font-size: 1.25rem; line-height: 1.6; }

        .w3-example-wrap {
          margin: 2.5rem 0;
          border-radius: 0.75rem;
          overflow: hidden;
          border: 1px solid var(--border-color);
          background: var(--bg-tertiary);
        }
        .w3-example-label {
          padding: 12px 16px;
          font-weight: 700;
          font-size: 1rem;
          color: var(--text-primary);
        }
        .w3-example-inner {
          margin: 0 16px 16px;
          background: #fff;
          border-left: 4px solid var(--accent-tertiary);
          border-radius: 6px;
          overflow: auto;
        }
        [data-theme='dark'] .w3-example-inner { background: #0f172a; }
        .w3-try-banner { padding: 0 16px 8px; font-weight: 700; color: var(--accent-tertiary); font-size: 1rem; }
        .w3-divider { border: none; border-top: 2px solid var(--border-color); margin: 3rem 0; }
        
        .w3-callout {
          margin: 2rem 0;
          padding: 1.5rem;
          border-radius: 0.75rem;
          border-left: 5px solid #64748b;
          background: var(--bg-tertiary);
        }
        .w3-callout strong { display: block; margin-bottom: 0.75rem; font-size: 1.4rem; font-weight: 800; }
        .w3-callout p { margin: 0; font-size: 1.25rem; color: var(--text-secondary); line-height: 1.6; }
        .callout-info { border-left-color: var(--accent-secondary); }
        .callout-tip { border-left-color: var(--accent-tertiary); }
        .callout-warn { border-left-color: #f59e0b; }
      `}</style>
    </article>
  );
};
