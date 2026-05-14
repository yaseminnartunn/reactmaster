import type { Language } from '../types';

export interface ConceptNode {
  id: string;
  labelTR: string;
  labelEN: string;
  x: number;
  y: number;
  r?: number;
  color: string;
  darkText?: boolean;
}

export interface ConceptMapData {
  titleTR: string;
  titleEN: string;
  viewBox: string;
  nodes: ConceptNode[];
  connections: { from: string; to: string }[];
}

const C = {
  pink: '#f472b6',
  violet: '#a78bfa',
  sky: '#38bdf8',
  mint: '#34d399',
  peach: '#fdba74',
  lemon: '#fde047',
  coral: '#ff7eb3',
  lilac: '#c4b5fd',
  aqua: '#5eead4',
};

const overview: ConceptMapData = {
  titleTR: 'React öğrenme yolu',
  titleEN: 'React learning path',
  viewBox: '0 0 520 280',
  nodes: [
    { id: 'core', labelTR: 'React', labelEN: 'React', x: 260, y: 140, r: 44, color: C.sky, darkText: true },
    { id: 'read', labelTR: 'Oku', labelEN: 'Read', x: 120, y: 80, r: 36, color: C.pink },
    { id: 'code', labelTR: 'Kod', labelEN: 'Code', x: 120, y: 200, r: 36, color: C.violet },
    { id: 'try', labelTR: 'Dene', labelEN: 'Try', x: 400, y: 80, r: 36, color: C.mint, darkText: true },
    { id: 'quiz', labelTR: 'Quiz', labelEN: 'Quiz', x: 400, y: 200, r: 36, color: C.peach, darkText: true },
  ],
  connections: [
    { from: 'core', to: 'read' },
    { from: 'core', to: 'code' },
    { from: 'core', to: 'try' },
    { from: 'core', to: 'quiz' },
  ],
};

const introToReact: ConceptMapData = {
  titleTR: 'React dünyası',
  titleEN: 'React universe',
  viewBox: '0 0 520 300',
  nodes: [
    { id: 'react', labelTR: 'React', labelEN: 'React', x: 260, y: 155, r: 42, color: C.sky, darkText: true },
    { id: 'meta', labelTR: 'Meta', labelEN: 'Meta', x: 110, y: 90, r: 34, color: C.violet },
    { id: 'ui', labelTR: 'Arayüz', labelEN: 'UI', x: 110, y: 220, r: 34, color: C.pink },
    { id: 'comp', labelTR: 'Bileşen', labelEN: 'Component', x: 410, y: 90, r: 34, color: C.mint, darkText: true },
    { id: 'vdom', labelTR: 'Sanal DOM', labelEN: 'Virtual DOM', x: 410, y: 220, r: 34, color: C.lemon, darkText: true },
  ],
  connections: [
    { from: 'react', to: 'meta' },
    { from: 'react', to: 'ui' },
    { from: 'react', to: 'comp' },
    { from: 'react', to: 'vdom' },
  ],
};

const jsxFundamentals: ConceptMapData = {
  titleTR: 'JSX yapı taşları',
  titleEN: 'JSX building blocks',
  viewBox: '0 0 520 300',
  nodes: [
    { id: 'jsx', labelTR: 'JSX', labelEN: 'JSX', x: 260, y: 150, r: 40, color: C.coral },
    { id: 'html', labelTR: 'HTML benzeri', labelEN: 'HTML-like', x: 100, y: 100, r: 34, color: C.sky, darkText: true },
    { id: 'expr', labelTR: '{ } ifade', labelEN: '{ } expr', x: 100, y: 210, r: 34, color: C.peach, darkText: true },
    { id: 'cn', labelTR: 'className', labelEN: 'className', x: 420, y: 100, r: 34, color: C.mint, darkText: true },
    { id: 'babel', labelTR: 'Babel', labelEN: 'Babel', x: 420, y: 210, r: 34, color: C.lilac, darkText: true },
  ],
  connections: [
    { from: 'jsx', to: 'html' },
    { from: 'jsx', to: 'expr' },
    { from: 'jsx', to: 'cn' },
    { from: 'jsx', to: 'babel' },
  ],
};

const componentsProps: ConceptMapData = {
  titleTR: 'Props akışı',
  titleEN: 'Props flow',
  viewBox: '0 0 520 280',
  nodes: [
    { id: 'parent', labelTR: 'Üst', labelEN: 'Parent', x: 260, y: 70, r: 38, color: C.violet },
    { id: 'props', labelTR: 'Props', labelEN: 'Props', x: 260, y: 175, r: 40, color: C.pink },
    { id: 'child', labelTR: 'Alt', labelEN: 'Child', x: 260, y: 250, r: 38, color: C.sky, darkText: true },
    { id: 'ro', labelTR: 'Salt okunur', labelEN: 'Read-only', x: 90, y: 175, r: 34, color: C.mint, darkText: true },
    { id: 'typed', labelTR: 'TS tipleri', labelEN: 'TS types', x: 430, y: 175, r: 34, color: C.peach, darkText: true },
  ],
  connections: [
    { from: 'parent', to: 'props' },
    { from: 'props', to: 'child' },
    { from: 'props', to: 'ro' },
    { from: 'props', to: 'typed' },
  ],
};

const stateUseState: ConceptMapData = {
  titleTR: 'State döngüsü',
  titleEN: 'State cycle',
  viewBox: '0 0 520 300',
  nodes: [
    { id: 'c', labelTR: 'Bileşen', labelEN: 'Component', x: 260, y: 150, r: 40, color: C.sky, darkText: true },
    { id: 's', labelTR: 'useState', labelEN: 'useState', x: 110, y: 100, r: 36, color: C.pink },
    { id: 'set', labelTR: 'setX', labelEN: 'setX', x: 110, y: 220, r: 34, color: C.violet },
    { id: 're', labelTR: 'Yeniden render', labelEN: 'Re-render', x: 410, y: 100, r: 36, color: C.mint, darkText: true },
    { id: 'ui', labelTR: 'Ekran', labelEN: 'UI', x: 410, y: 220, r: 34, color: C.lemon, darkText: true },
  ],
  connections: [
    { from: 'c', to: 's' },
    { from: 's', to: 'set' },
    { from: 'set', to: 're' },
    { from: 're', to: 'ui' },
    { from: 'c', to: 're' },
  ],
};

const useEffectHook: ConceptMapData = {
  titleTR: 'useEffect zaman çizelgesi',
  titleEN: 'useEffect timeline',
  viewBox: '0 0 520 280',
  nodes: [
    { id: 'mount', labelTR: 'Mount', labelEN: 'Mount', x: 120, y: 140, r: 36, color: C.mint, darkText: true },
    { id: 'fx', labelTR: 'Efekt', labelEN: 'Effect', x: 260, y: 140, r: 40, color: C.violet },
    { id: 'deps', labelTR: '[] bağımlılık', labelEN: 'Deps []', x: 400, y: 90, r: 34, color: C.peach, darkText: true },
    { id: 'clean', labelTR: 'Cleanup', labelEN: 'Cleanup', x: 400, y: 200, r: 34, color: C.pink },
  ],
  connections: [
    { from: 'mount', to: 'fx' },
    { from: 'fx', to: 'deps' },
    { from: 'fx', to: 'clean' },
  ],
};

const eventHandling: ConceptMapData = {
  titleTR: 'Olaylar (events)',
  titleEN: 'Events',
  viewBox: '0 0 520 280',
  nodes: [
    { id: 'el', labelTR: 'DOM', labelEN: 'DOM', x: 130, y: 140, r: 36, color: C.sky, darkText: true },
    { id: 'ev', labelTR: 'onClick…', labelEN: 'onClick…', x: 260, y: 140, r: 40, color: C.pink },
    { id: 'fn', labelTR: 'Handler', labelEN: 'Handler', x: 390, y: 140, r: 36, color: C.mint, darkText: true },
  ],
  connections: [
    { from: 'el', to: 'ev' },
    { from: 'ev', to: 'fn' },
  ],
};

const conditionalRendering: ConceptMapData = {
  titleTR: 'Koşullu UI',
  titleEN: 'Conditional UI',
  viewBox: '0 0 520 280',
  nodes: [
    { id: 'data', labelTR: 'Veri', labelEN: 'Data', x: 140, y: 140, r: 36, color: C.violet },
    { id: 'cond', labelTR: '? : &&', labelEN: '? : &&', x: 260, y: 140, r: 40, color: C.coral },
    { id: 'view', labelTR: 'Görünüm', labelEN: 'View', x: 380, y: 140, r: 36, color: C.aqua, darkText: true },
  ],
  connections: [
    { from: 'data', to: 'cond' },
    { from: 'cond', to: 'view' },
  ],
};

const listsAndKeys: ConceptMapData = {
  titleTR: 'Liste & key',
  titleEN: 'List & key',
  viewBox: '0 0 520 280',
  nodes: [
    { id: 'arr', labelTR: 'Dizi', labelEN: 'Array', x: 130, y: 140, r: 36, color: C.peach, darkText: true },
    { id: 'map', labelTR: '.map()', labelEN: '.map()', x: 260, y: 140, r: 38, color: C.pink },
    { id: 'key', labelTR: 'key=', labelEN: 'key=', x: 390, y: 140, r: 36, color: C.mint, darkText: true },
  ],
  connections: [
    { from: 'arr', to: 'map' },
    { from: 'map', to: 'key' },
  ],
};

const formsControlled: ConceptMapData = {
  titleTR: 'Kontrollü form',
  titleEN: 'Controlled form',
  viewBox: '0 0 520 280',
  nodes: [
    { id: 'st', labelTR: 'State', labelEN: 'State', x: 150, y: 140, r: 36, color: C.violet },
    { id: 'val', labelTR: 'value', labelEN: 'value', x: 260, y: 90, r: 32, color: C.sky, darkText: true },
    { id: 'ch', labelTR: 'onChange', labelEN: 'onChange', x: 370, y: 140, r: 36, color: C.pink },
    { id: 'inp', labelTR: 'input', labelEN: 'input', x: 260, y: 210, r: 34, color: C.mint, darkText: true },
  ],
  connections: [
    { from: 'st', to: 'val' },
    { from: 'val', to: 'ch' },
    { from: 'ch', to: 'st' },
    { from: 'inp', to: 'ch' },
  ],
};

const useContextHook: ConceptMapData = {
  titleTR: 'Context ağı',
  titleEN: 'Context mesh',
  viewBox: '0 0 520 300',
  nodes: [
    { id: 'prov', labelTR: 'Provider', labelEN: 'Provider', x: 260, y: 80, r: 38, color: C.violet },
    { id: 'ctx', labelTR: 'Context', labelEN: 'Context', x: 260, y: 175, r: 40, color: C.pink },
    { id: 'c1', labelTR: 'Tüketici', labelEN: 'Consumer', x: 120, y: 240, r: 34, color: C.sky, darkText: true },
    { id: 'c2', labelTR: 'Tüketici', labelEN: 'Consumer', x: 260, y: 255, r: 34, color: C.mint, darkText: true },
    { id: 'c3', labelTR: 'Tüketici', labelEN: 'Consumer', x: 400, y: 240, r: 34, color: C.peach, darkText: true },
  ],
  connections: [
    { from: 'prov', to: 'ctx' },
    { from: 'ctx', to: 'c1' },
    { from: 'ctx', to: 'c2' },
    { from: 'ctx', to: 'c3' },
  ],
};

const reactRouter: ConceptMapData = {
  titleTR: 'Yönlendirme',
  titleEN: 'Routing',
  viewBox: '0 0 520 280',
  nodes: [
    { id: 'url', labelTR: 'URL', labelEN: 'URL', x: 120, y: 140, r: 36, color: C.sky, darkText: true },
    { id: 'rtr', labelTR: 'Router', labelEN: 'Router', x: 260, y: 140, r: 40, color: C.violet },
    { id: 'route', labelTR: 'Route', labelEN: 'Route', x: 400, y: 140, r: 36, color: C.pink },
  ],
  connections: [
    { from: 'url', to: 'rtr' },
    { from: 'rtr', to: 'route' },
  ],
};

const BY_SLUG: Record<string, ConceptMapData> = {
  overview,
  'intro-to-react': introToReact,
  'jsx-fundamentals': jsxFundamentals,
  'components-props': componentsProps,
  'state-usestate': stateUseState,
  'useeffect-hook': useEffectHook,
  'event-handling': eventHandling,
  'conditional-rendering': conditionalRendering,
  'lists-and-keys': listsAndKeys,
  'forms-and-controlled-components': formsControlled,
  'lifting-state-up': componentsProps,
  'usecontext-hook': useContextHook,
  'usereducer-hook': stateUseState,
  'usememo-and-usecallback': useEffectHook,
  'useref-hook': stateUseState,
  'custom-hooks': useEffectHook,
  fragments: jsxFundamentals,
  portals: reactRouter,
  'error-boundaries': useEffectHook,
  'higher-order-components': componentsProps,
  'render-props': componentsProps,
  'context-api-in-depth': useContextHook,
  'react-router': reactRouter,
  'data-fetching': eventHandling,
  'performance-optimization': stateUseState,
  'react-testing': overview,
  'react-deployment': overview,
};

export function getConceptMapBySlug(slug: string): ConceptMapData {
  return BY_SLUG[slug] ?? overview;
}

export function conceptMapTitle(data: ConceptMapData, lang: Language): string {
  return lang === 'tr' ? data.titleTR : data.titleEN;
}

export function conceptNodeLabel(node: ConceptNode, lang: Language): string {
  return lang === 'tr' ? node.labelTR : node.labelEN;
}
