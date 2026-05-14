import React, { useEffect, useMemo, useRef, useState } from 'react';
import type { EmpathyLineOverride } from '../types';
import Prism from 'prismjs';
import 'prismjs/components/prism-jsx';
import 'prismjs/components/prism-tsx';
import 'prismjs/components/prism-bash';
import 'prismjs/components/prism-markup';
import 'prismjs/components/prism-javascript';
import { useEmpathy } from '../context/EmpathyContext';
import { Baby, Briefcase, Play, Square } from 'lucide-react';

const W3_GREEN = '#04AA6D';

function heuristicLineNote(line: string, lang: 'tr' | 'en'): string {
  const t = line.trim();
  if (!t) return lang === 'tr' ? 'Boş satır — okunabilirlik için bırakılmış olabilir.' : 'Empty line — often for readability.';
  if (/^import\s/.test(t)) return lang === 'tr' ? 'Harici modülden parça alıyorsun (React, hook vb.).' : 'Imports pieces from another module.';
  if (/^export\s/.test(t)) return lang === 'tr' ? 'Bu dosyadan dışarıya bir şey sunuyorsun.' : 'Exports something from this file.';
  if (/\buseState\s*\(/.test(t)) return lang === 'tr' ? 'Bileşen içinde değişebilen durum tanımı.' : 'Defines mutable state inside the component.';
  if (/\buseEffect\s*\(/.test(t)) return lang === 'tr' ? 'Render sonrası yan etki (API, abonelik, DOM).' : 'Side effect after render (API, subscription, DOM).';
  if (/^\s*return\s*\(?/.test(t)) return lang === 'tr' ? 'Ekranda gösterilecek JSX / sonuç.' : 'JSX / result shown on screen.';
  if (/function\s+\w+/.test(t) || /const\s+\w+\s*=\s*\(/.test(t)) return lang === 'tr' ? 'Yeniden kullanılabilir fonksiyon bileşeni.' : 'Reusable function component.';
  if (/interface\s+\w+/.test(t)) return lang === 'tr' ? 'TypeScript tip sözleşmesi.' : 'TypeScript shape contract.';
  if (/<\/?[a-zA-Z]/.test(t)) return lang === 'tr' ? 'JSX etiketi — tarayıcıda DOM’a dönüşür.' : 'JSX tag — becomes DOM in the browser.';
  if (/^\s*\/\//.test(t) || /^\s*\/\*/.test(t)) return lang === 'tr' ? 'Yorum — çalışmaz, seni yönlendirir.' : 'Comment — not executed, guides you.';
  return lang === 'tr' ? 'Bu satır akışın bir parçası; satır satır oku.' : 'Part of the flow — read line by line.';
}

function isSeniorHotLine(line: string): boolean {
  const t = line.trim();
  if (!t) return false;
  return /^(import|export)\b|useState|useEffect|useContext|useReducer|return\s|interface\s|type\s|function\s|<[A-Z]/.test(t);
}

interface CodeEmpathyBlockProps {
  code: string;
  prismLang: string;
  language: 'tr' | 'en';
  exampleLabel: string;
  noteAfter?: string;
  empathyOverrides?: EmpathyLineOverride[];
}

export const CodeEmpathyBlock: React.FC<CodeEmpathyBlockProps> = ({
  code,
  prismLang,
  language,
  exampleLabel,
  noteAfter,
  empathyOverrides,
}) => {
  const { level, setLevel, toggleLevel } = useEmpathy();
  const [stepOn, setStepOn] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);
  const preRef = useRef<HTMLPreElement>(null);

  const lines = useMemo(() => code.trim().split('\n'), [code]);
  const overrideMap = useMemo(() => {
    const m = new Map<number, { tr: string; en: string }>();
    empathyOverrides?.forEach((o) => m.set(o.line, { tr: o.tr, en: o.en }));
    return m;
  }, [empathyOverrides]);

  useEffect(() => {
    if (level !== 'senior' || !preRef.current) return;
    const id = requestAnimationFrame(() => Prism.highlightElement(preRef.current!));
    return () => cancelAnimationFrame(id);
  }, [code, prismLang, level]);

  useEffect(() => {
    if (!stepOn || level !== 'junior') {
      setStepIdx(0);
      return;
    }
    const id = window.setInterval(() => {
      setStepIdx((i) => (i + 1) % Math.max(1, lines.length));
    }, 1100);
    return () => window.clearInterval(id);
  }, [stepOn, lines.length, level]);

  const L =
    language === 'tr'
      ? {
          junior: 'Junior',
          senior: 'Senior',
          empathy: 'Empati modu',
          step: 'Satır satır',
          stop: 'Durdur',
          copy: 'Kopyala',
        }
      : {
          junior: 'Junior',
          senior: 'Senior',
          empathy: 'Empathy mode',
          step: 'Step through',
          stop: 'Stop',
          copy: 'Copy',
        };

  const lineNote = (i: number, line: string) => {
    const o = overrideMap.get(i);
    if (o) return language === 'tr' ? o.tr : o.en;
    return heuristicLineNote(line, language);
  };

  return (
    <div className="empathy-wrap w3-example-wrap">
      <div className="empathy-toolbar">
        <span className="empathy-label">{exampleLabel}</span>
        <div className="empathy-toggles">
          <span className="empathy-mini">{L.empathy}</span>
          <button type="button" className={`emp-btn ${level === 'junior' ? 'on' : ''}`} onClick={() => setLevel('junior')}>
            <Baby size={14} /> {L.junior}
          </button>
          <button type="button" className={`emp-btn ${level === 'senior' ? 'on' : ''}`} onClick={() => setLevel('senior')}>
            <Briefcase size={14} /> {L.senior}
          </button>
          {level === 'junior' && (
            <button type="button" className="emp-btn step" onClick={() => setStepOn((s) => !s)}>
              {stepOn ? <Square size={14} /> : <Play size={14} />}
              {stepOn ? L.stop : L.step}
            </button>
          )}
        </div>
      </div>

      {level === 'junior' ? (
        <div className="junior-lines">
          {lines.map((line, i) => {
            const active = stepOn && stepIdx === i;
            return (
              <div key={i} className={`jl-row ${active ? 'jl-active' : ''}`}>
                <div className="jl-gutter">
                  <span className="jl-num">{i + 1}</span>
                  {active && <span className="jl-pointer" aria-hidden />}
                </div>
                <div className="jl-main">
                  <pre className="jl-code">
                    <code>{line || ' '}</code>
                  </pre>
                  <div className="jl-note">{lineNote(i, line)}</div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="w3-example-inner senior-inner">
          <pre className={`language-${prismLang}`} ref={preRef}>
            <code className={`language-${prismLang}`}>{code.trim()}</code>
          </pre>
          <div className="senior-strip">
            {lines.map((line, i) =>
              isSeniorHotLine(line) ? (
                <span key={i} className="senior-chip">
                  L{i + 1}
                </span>
              ) : null,
            )}
          </div>
        </div>
      )}

      <div className="w3-example-actions">
        <button type="button" className="w3-try-btn" onClick={() => navigator.clipboard.writeText(code.trim())}>
          {prismLang.toUpperCase()} · {L.copy}
        </button>
        <button type="button" className="w3-try-btn ghost" onClick={toggleLevel}>
          {level === 'junior' ? L.senior : L.junior}
        </button>
      </div>
      {noteAfter && <p className="w3-code-note">{noteAfter}</p>}

      <style>{`
        .empathy-wrap.w3-example-wrap {
          margin: 1.75rem 0;
          border-radius: 8px;
          overflow: hidden;
          border: 1px solid var(--border-color);
          background: #e2e8f0;
        }
        [data-theme='dark'] .empathy-wrap.w3-example-wrap {
          background: #334155;
        }
        .empathy-toolbar {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 0.5rem;
          padding: 8px 12px;
          background: var(--bg-tertiary);
          border-bottom: 1px solid var(--border-color);
        }
        .empathy-label { font-weight: 700; font-size: 0.9rem; }
        .empathy-toggles { display: flex; flex-wrap: wrap; gap: 0.35rem; align-items: center; }
        .empathy-mini { font-size: 0.72rem; color: var(--text-secondary); margin-right: 0.25rem; }
        .emp-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.25rem;
          padding: 0.3rem 0.55rem;
          border-radius: 999px;
          font-size: 0.75rem;
          font-weight: 700;
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          color: var(--text-primary);
        }
        .emp-btn.on {
          background: linear-gradient(135deg, #f472b6, #a78bfa);
          color: #fff;
          border-color: transparent;
        }
        .emp-btn.step { background: #0f172a; color: #e2e8f0; }
        .junior-lines {
          margin: 0 12px 12px;
          background: #fff;
          border-left: 4px solid ${W3_GREEN};
          border-radius: 6px;
          overflow: hidden;
        }
        [data-theme='dark'] .junior-lines { background: #0f172a; }
        .jl-row {
          display: flex;
          border-bottom: 1px solid rgba(148, 163, 184, 0.25);
          transition: background 0.2s;
        }
        .jl-row:last-child { border-bottom: none; }
        .jl-row.jl-active {
          background: linear-gradient(90deg, rgba(244, 114, 182, 0.15), rgba(167, 139, 250, 0.12));
        }
        .jl-gutter {
          width: 48px;
          flex-shrink: 0;
          background: rgba(244, 114, 182, 0.12);
          display: flex;
          flex-direction: column;
          align-items: center;
          padding-top: 6px;
          position: relative;
        }
        .jl-num { font-size: 0.7rem; font-weight: 800; color: var(--text-secondary); font-family: var(--font-mono); }
        .jl-pointer {
          width: 0;
          height: 0;
          border-top: 7px solid transparent;
          border-bottom: 7px solid transparent;
          border-left: 10px solid #ec4899;
          margin-top: 4px;
        }
        .jl-main { flex: 1; min-width: 0; padding: 6px 10px 8px; }
        .jl-code {
          margin: 0;
          font-family: var(--font-mono);
          font-size: 0.8rem;
          line-height: 1.45;
          white-space: pre-wrap;
          word-break: break-word;
          color: var(--text-primary);
        }
        .jl-note {
          font-size: 0.72rem;
          color: var(--text-secondary);
          margin-top: 4px;
          padding: 4px 8px;
          border-radius: 6px;
          background: rgba(56, 189, 248, 0.12);
          border-left: 3px solid #38bdf8;
        }
        .senior-inner { margin: 0 12px 12px; }
        .senior-strip {
          display: flex;
          flex-wrap: wrap;
          gap: 0.25rem;
          padding: 6px 10px;
          background: rgba(167, 139, 250, 0.12);
        }
        .senior-chip {
          font-size: 0.65rem;
          font-weight: 800;
          padding: 0.15rem 0.4rem;
          border-radius: 6px;
          background: #a78bfa;
          color: #1e1b2e;
        }
        .w3-try-btn.ghost {
          background: var(--bg-tertiary);
          color: var(--text-primary);
        }
      `}</style>
    </div>
  );
};
