import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Copy, Maximize2, Minimize2, Play, RotateCcw, Square, Baby, Briefcase } from 'lucide-react';
import { useEmpathyOptional } from '../context/EmpathyContext';

const W3_GREEN = '#04AA6D';

function liveHtmlLineHint(line: string, lang: 'tr' | 'en'): string {
  const t = line.trim();
  if (!t) return lang === 'tr' ? 'Boş satır.' : 'Empty line.';
  if (/<!DOCTYPE/i.test(t)) return lang === 'tr' ? 'Belge türü — tarayıcıya HTML5 olduğunu söyler.' : 'Document type — tells the browser this is HTML5.';
  if (/<html/i.test(t)) return lang === 'tr' ? 'Kök etiket — tüm sayfa bunun içinde.' : 'Root element — the whole page lives inside.';
  if (/<head/i.test(t)) return lang === 'tr' ? 'Meta, başlık, stil; ekranda görünmez hazırlık.' : 'Meta, title, styles — invisible setup.';
  if (/<style/i.test(t)) return lang === 'tr' ? 'CSS kuralları — görünümü şekillendirir.' : 'CSS rules — shapes how things look.';
  if (/<body/i.test(t)) return lang === 'tr' ? 'Görünen içerik burada başlar.' : 'Visible page content starts here.';
  if (/<div/i.test(t)) return lang === 'tr' ? 'Kutu / düzen konteyneri.' : 'Box / layout container.';
  if (/<button/i.test(t)) return lang === 'tr' ? 'Tıklanabilir kontrol — onclick ile JS bağlanır.' : 'Clickable control — often wired with onclick.';
  if (/<\/\w+>/.test(t)) return lang === 'tr' ? 'Etiketi kapatıyorsun; ağaç dengeli kalır.' : 'Closing tag — keeps the tree balanced.';
  return lang === 'tr' ? 'Bu satır yapı veya stilin parçası.' : 'Part of structure or styling.';
}

interface LiveCodePlaygroundProps {
  title: string;
  subtitle?: string;
  initialDocument: string;
  language: 'tr' | 'en';
}

export const LiveCodePlayground: React.FC<LiveCodePlaygroundProps> = ({
  title,
  subtitle,
  initialDocument,
  language,
}) => {
  const [src, setSrc] = useState('');
  const [editor, setEditor] = useState(initialDocument);
  const [hasRun, setHasRun] = useState(false);
  const [previewKey, setPreviewKey] = useState(0);
  const [copied, setCopied] = useState(false);
  const [fs, setFs] = useState(false);
  const empathy = useEmpathyOptional();
  const [linePlay, setLinePlay] = useState(false);
  const [lineIdx, setLineIdx] = useState(0);
  const wrapRef = useRef<HTMLDivElement>(null);
  const taRef = useRef<HTMLTextAreaElement>(null);

  const editorLines = editor.split('\n');

  useEffect(() => {
    if (!linePlay) {
      setLineIdx(0);
      return;
    }
    if (!empathy || empathy.level !== 'junior') return;
    const n = Math.max(1, editor.split('\n').length);
    const id = window.setInterval(() => {
      setLineIdx((i) => (i + 1) % n);
    }, 950);
    return () => window.clearInterval(id);
  }, [linePlay, empathy, editor]);

  useEffect(() => {
    setLineIdx(0);
    setLinePlay(false);
    setEditor(initialDocument);
    setSrc('');
    setHasRun(false);
    setPreviewKey((k) => k + 1);
  }, [initialDocument]);

  const L = language === 'tr'
    ? {
        run: 'Çalıştır',
        copy: 'Kopyala',
        reset: 'Sıfırla',
        preview: 'Önizleme',
        tabHint: 'HTML / CSS / JS',
        keys: 'Ctrl+Enter = Çalıştır',
        tabSpaces: 'Tab = 2 boşluk',
        copied: 'Panoya kopyalandı',
        empathy: 'Canlı kod — empati',
        junior: 'Junior',
        senior: 'Senior',
        lineTour: 'Satır turu',
        lineStop: 'Durdur',
        clickToRun: 'Kodunuzu çalıştırmak için "Çalıştır" butonuna basın.',
      }
    : {
        run: 'Run',
        copy: 'Copy',
        reset: 'Reset',
        preview: 'Preview',
        tabHint: 'HTML / CSS / JS',
        keys: 'Ctrl+Enter = Run',
        tabSpaces: 'Tab = 2 spaces',
        copied: 'Copied to clipboard',
        empathy: 'Live code — empathy',
        junior: 'Junior',
        senior: 'Senior',
        lineTour: 'Line tour',
        lineStop: 'Stop',
        clickToRun: 'Press "Run" to see the output.',
      };

  const run = useCallback(() => {
    setSrc(editor);
    setHasRun(true);
    setPreviewKey((k) => k + 1);
  }, [editor]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(editor);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const reset = () => {
    setEditor(initialDocument);
    setSrc('');
    setHasRun(false);
    setPreviewKey((k) => k + 1);
  };

  useEffect(() => {
    const onFs = () => setFs(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  const toggleFs = async () => {
    const el = wrapRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      await el.requestFullscreen().catch(() => {});
    } else {
      await document.exitFullscreen().catch(() => {});
    }
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      run();
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      const t = e.currentTarget;
      const start = t.selectionStart;
      const end = t.selectionEnd;
      const next = `${t.value.slice(0, start)}  ${t.value.slice(end)}`;
      setEditor(next);
      requestAnimationFrame(() => {
        t.selectionStart = t.selectionEnd = start + 2;
      });
    }
  };

  return (
    <div
      ref={wrapRef}
      className={`live-playground ${fs ? 'live-playground-fs' : ''}`}
      style={{
        marginTop: '1.25rem',
        borderRadius: '14px',
        overflow: 'hidden',
        border: '1px solid var(--border-color)',
        background: 'var(--bg-secondary)',
        boxShadow: 'var(--shadow)',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          padding: '10px 14px',
          background: '#1e293b',
          color: '#e2e8f0',
          fontSize: '13px',
        }}
      >
        <span style={{ display: 'flex', gap: 6 }}>
          <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#ef4444' }} />
          <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#eab308' }} />
          <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#22c55e' }} />
        </span>
        <span style={{ fontWeight: 600, flex: 1 }}>{title}</span>
        <span style={{ opacity: 0.85, fontSize: 12 }}>{L.keys}</span>
        <button type="button" className="lp-mini" onClick={handleCopy} title={L.copy}>
          <Copy size={14} /> {L.copy}
        </button>
        <button type="button" className="lp-mini" onClick={reset} title={L.reset}>
          <RotateCcw size={14} /> {L.reset}
        </button>
        <button type="button" className="lp-mini" onClick={toggleFs} title="Fullscreen">
          {fs ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
        </button>
      </div>
      {empathy && (
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: 8,
            padding: '6px 12px',
            background: '#0f172a',
            borderBottom: '1px solid #334155',
            fontSize: 12,
            color: '#e2e8f0',
          }}
        >
          <span style={{ opacity: 0.85 }}>{L.empathy}</span>
          <button
            type="button"
            className="lp-mini"
            style={{ opacity: empathy.level === 'junior' ? 1 : 0.6 }}
            onClick={() => empathy.setLevel('junior')}
          >
            <Baby size={14} /> {L.junior}
          </button>
          <button
            type="button"
            className="lp-mini"
            style={{ opacity: empathy.level === 'senior' ? 1 : 0.6 }}
            onClick={() => empathy.setLevel('senior')}
          >
            <Briefcase size={14} /> {L.senior}
          </button>
          {empathy.level === 'junior' && (
            <button type="button" className="lp-mini" onClick={() => setLinePlay((p) => !p)}>
              {linePlay ? <Square size={14} /> : <Play size={14} />}
              {linePlay ? L.lineStop : L.lineTour}
            </button>
          )}
        </div>
      )}
      {subtitle && (
        <div style={{ padding: '8px 14px', fontSize: '13px', color: 'var(--text-secondary)', borderBottom: '1px solid var(--border-color)' }}>
          {subtitle}
        </div>
      )}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          minHeight: 280,
        }}
        className="live-playground-grid"
      >
        <div style={{ display: 'flex', flexDirection: 'column', borderRight: '1px solid var(--border-color)' }}>
          <div style={{ padding: '6px 10px', fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)', background: 'var(--bg-tertiary)' }}>
            {L.tabHint}
          </div>
          <textarea
            ref={taRef}
            value={editor}
            onChange={(e) => setEditor(e.target.value)}
            onKeyDown={onKeyDown}
            spellCheck={false}
            style={{
              flex: 1,
              width: '100%',
              minHeight: 240,
              padding: '12px',
              fontFamily: 'var(--font-mono)',
              fontSize: '13px',
              lineHeight: 1.5,
              border: 'none',
              resize: 'vertical',
              background: '#0f172a',
              color: '#e2e8f0',
              outline: 'none',
            }}
          />
          {empathy?.level === 'junior' && (
            <div
              style={{
                padding: '8px 10px',
                fontSize: 11,
                lineHeight: 1.45,
                color: '#e2e8f0',
                background: '#111c33',
                borderTop: '1px solid #334155',
                maxHeight: 72,
                overflow: 'auto',
              }}
            >
              <strong style={{ color: '#f472b6' }}>L{lineIdx + 1}</strong>
              {linePlay ? <span style={{ marginLeft: 6, color: '#86efac' }}>▶</span> : null}
              <span style={{ marginLeft: 8 }}>{liveHtmlLineHint(editorLines[lineIdx] ?? '', language)}</span>
            </div>
          )}
          <div style={{ padding: '4px 10px', fontSize: 11, color: 'var(--text-secondary)', background: 'var(--bg-tertiary)' }}>{L.tabSpaces}</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', background: '#fff', position: 'relative' }}>
          <div style={{ padding: '6px 10px', fontSize: 12, fontWeight: 600, color: '#334155', background: '#f1f5f9' }}>{L.preview}</div>
          {!hasRun && (
            <div style={{ 
              position: 'absolute', 
              top: 30, left: 0, right: 0, bottom: 0, 
              display: 'flex', alignItems: 'center', justifyContent: 'center', 
              padding: 20, textAlign: 'center', color: '#64748b', fontSize: 14,
              background: '#fff', zIndex: 5
            }}>
              {L.clickToRun}
            </div>
          )}
          <iframe
            key={previewKey}
            title={L.preview}
            srcDoc={src}
            style={{ flex: 1, width: '100%', minHeight: 220, border: 'none', background: '#fff' }}
          />
        </div>
      </div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'flex-end',
          alignItems: 'center',
          gap: 12,
          padding: '10px 14px',
          background: '#0f172a',
          borderTop: '1px solid #334155',
        }}
      >
        {copied && <span style={{ color: '#86efac', fontSize: 13 }}>{L.copied}</span>}
        <button
          type="button"
          onClick={run}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            background: W3_GREEN,
            color: '#fff',
            fontWeight: 700,
            padding: '10px 20px',
            borderRadius: 8,
            border: 'none',
            cursor: 'pointer',
            fontSize: '14px',
          }}
        >
          <Play size={18} fill="currentColor" />
          {L.run}
        </button>
      </div>
      <style>{`
        .lp-mini {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          padding: 4px 8px;
          border-radius: 6px;
          border: none;
          background: rgba(255,255,255,0.08);
          color: #e2e8f0;
          font-size: 12px;
          cursor: pointer;
        }
        .lp-mini:hover { background: rgba(255,255,255,0.15); }
        .live-playground-fs { border-radius: 0 !important; }
        .live-playground-fs .live-playground-grid {
          min-height: calc(100vh - 200px);
        }
        @media (max-width: 900px) {
          .live-playground-grid {
            grid-template-columns: 1fr !important;
          }
          .live-playground-grid > div:first-child {
            border-right: none !important;
            border-bottom: 1px solid var(--border-color);
          }
        }
      `}</style>
    </div>
  );
};
