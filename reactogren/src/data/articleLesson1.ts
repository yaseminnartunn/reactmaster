import type { ArticleSection } from '../types';

const FIRST_APP_TR = `// React uygulamasının giriş noktası
import React from 'react';
import ReactDOM from 'react-dom/client';

function App() {
  return <h1>Merhaba Dünya!</h1>;
}

const root = ReactDOM.createRoot(document.getElementById('root')!);
root.render(<App />);`;

const FIRST_APP_EN = `// React app entry point
import React from 'react';
import ReactDOM from 'react-dom/client';

function App() {
  return <h1>Hello World!</h1>;
}

const root = ReactDOM.createRoot(document.getElementById('root')!);
root.render(<App />);`;

const PROPS_TR = `// React bileşeni — TSX ile
interface GreetingProps {
  name: string;
}

function Greeting({ name }: GreetingProps) {
  return (
    <div>
      <h2>Hoş geldin, {name}!</h2>
      <p>Bu bir React TSX bileşenidir.</p>
    </div>
  );
}

export default Greeting;`;

const PROPS_EN = `// React component — with TSX
interface GreetingProps {
  name: string;
}

function Greeting({ name }: GreetingProps) {
  return (
    <div>
      <h2>Welcome, {name}!</h2>
      <p>This is a React TSX component.</p>
    </div>
  );
}

export default Greeting;`;

const LIVE_HTML_TR = `<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; padding: 20px; background: #eff6ff; }
    h1 { color: #1d4ed8; }
    .card { background: white; border-radius: 8px; padding: 16px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); max-width: 300px; }
    button { background: #2563eb; color: white; border: none; padding: 8px 16px; border-radius: 6px; cursor: pointer; }
    button:hover { background: #1d4ed8; }
    #msg { margin-top: 10px; color: #16a34a; font-weight: bold; }
  </style>
</head>
<body>
  <div class="card">
    <h1>Merhaba Dünya!</h1>
    <p>React bileşeni gibi düşün: tekrar kullanılabilir bir kart.</p>
    <button onclick="document.getElementById('msg').textContent='React öğreniyorum! 🚀'">
      Beni Tıkla
    </button>
    <div id="msg"></div>
  </div>
</body>
</html>`;

const LIVE_HTML_EN = `<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; padding: 20px; background: #eff6ff; }
    h1 { color: #1d4ed8; }
    .card { background: white; border-radius: 8px; padding: 16px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); max-width: 300px; }
    button { background: #2563eb; color: white; border: none; padding: 8px 16px; border-radius: 6px; cursor: pointer; }
    button:hover { background: #1d4ed8; }
    #msg { margin-top: 10px; color: #16a34a; font-weight: bold; }
  </style>
</head>
<body>
  <div class="card">
    <h1>Hello World!</h1>
    <p>Think like a React component: a reusable card.</p>
    <button onclick="document.getElementById('msg').textContent='Learning React! 🚀'">
      Click me
    </button>
    <div id="msg"></div>
  </div>
</body>
</html>`;

export const articleLesson1TR: ArticleSection[] = [
  {
    type: 'h2',
    id: 'what-is-react',
    text: 'React Nedir?',
  },
  {
    type: 'p',
    text: 'Facebook (Meta) tarafından geliştirilen, kullanıcı arayüzleri oluşturmak için kullanılan bir JavaScript kütüphanesidir. Tek başına bir “framework” değildir; fakat ekosistem (React Router, state kütüphaneleri, test araçları) ile birlikte tam teşekküllü uygulamalar kurulur.',
  },
  {
    type: 'p',
    text: 'React’i öğrenirken en çok kazandığın beceri “büyük problemi küçük bileşenlere bölmek” olur. Bir e-ticaret sayfası bile sepet, ürün kartı, filtre ve başlık gibi parçalara ayrılabilir; her parça kendi sorumluluğunu taşır. Bu modülerlik, hem okunabilirliği artırır hem de ekip çalışmasında farklı dosyalarda güvenle ilerlemeni sağlar.',
  },
  {
    type: 'h2',
    id: 'why-react',
    text: 'Neden React?',
  },
  {
    type: 'p',
    text: 'React, web uygulamalarını küçük, yeniden kullanılabilir bileşenlere ayırmanı sağlar. Her bileşen kendi durumunu (state) yönetir ve değişiklikler otomatik olarak ekrana yansır. Bu sayede büyük ve karmaşık uygulamalar çok daha düzenli bir şekilde geliştirilebilir. Aynı bileşenleri mobil (React Native) ve masaüstü benzeri ortamlarda da benzer düşünceyle kullanabilirsin.',
  },
  {
    type: 'recap',
    title: '⚡ Hızlı tekrar',
    cards: [
      {
        emoji: '⚡',
        title: 'Hızlı',
        text: 'Virtual DOM sayesinde sadece değişen kısımlar güncellenir.',
      },
      {
        emoji: '🧩',
        title: 'Bileşen tabanlı',
        text: 'Küçük parçalardan büyük arayüzler oluşturulur.',
      },
      {
        emoji: '🔁',
        title: 'Yeniden kullanılabilir',
        text: 'Bir kez yaz, her yerde kullan.',
      },
    ],
  },
  { type: 'divider' },
  {
    type: 'h2',
    id: 'first-app',
    text: 'İlk React Uygulaması',
  },
  {
    type: 'p',
    text: 'Modern projelerde giriş noktası genellikle main.tsx (veya main.jsx) dosyasıdır. createRoot ile kök DOM düğümüne bağlanır ve kök bileşen render edilir.',
  },
  {
    type: 'p',
    text: 'İlk render’da React, sanal ağacı gerçek DOM ile karşılaştırır; sonraki güncellemelerde sadece farklı olan düğümleri günceller. Bu yüzden giriş dosyanda kökü doğru seçmek (genelde #root) ve tek bir kök bileşenle başlamak önemlidir. Aşağıdaki örnekte sıra: modülleri içe aktar → App bileşenini tanımla → DOM köküne bağlan → ekrana bas.',
  },
  {
    type: 'codeBlock',
    title: 'TSX',
    lang: 'tsx',
    code: FIRST_APP_TR,
    empathyOverrides: [
      { line: 0, tr: 'Dosyanın amacını anlatır; çalışmaz.', en: 'Explains the file purpose; not executed.' },
      { line: 1, tr: 'UI parçaları (JSX) için React çekirdeği.', en: 'React core for UI pieces (JSX).' },
      { line: 2, tr: 'Tarayıcıdaki gerçek DOM’a React bağlar.', en: 'Connects React to the real browser DOM.' },
      { line: 4, tr: 'Uygulamanın görünen ağacı buradan başlar.', en: 'Your visible UI tree starts here.' },
      { line: 8, tr: 'HTML’deki #root düğümüne React kökü.', en: 'React root attached to #root in HTML.' },
      { line: 9, tr: 'App’i ekrana bas — bundan sonra güncellemeler state ile gelir.', en: 'Paints App; further updates come from state.' },
    ],
  },
  {
    type: 'callout',
    variant: 'info',
    title: 'Bilgi',
    text: 'React uygulamaları genellikle Vite veya Create React App ile oluşturulur. TypeScript kullanıyorsan dosya uzantısı .tsx olur; böylece JSX ile birlikte tip güvenliği elde edersin.',
  },
  {
    type: 'h2',
    id: 'props-example',
    text: 'Props ile bileşen örneği',
  },
  {
    type: 'p',
    text: 'Props, üst bileşenden alt bileşene veri aktarır. Arayüzü parametreleştirir; aynı bileşeni farklı verilerle tekrar kullanmanı sağlar.',
  },
  {
    type: 'codeBlock',
    title: 'TSX',
    lang: 'tsx',
    code: PROPS_TR,
  },
  {
    type: 'tryIt',
    title: 'Kodla Deneyin',
    subtitle: "React Nedir — tarayıcıda HTML/CSS/JS ile deneme (W3Schools tarzı 'Try it Yourself')",
    initialDocument: LIVE_HTML_TR,
  },
  {
    type: 'faq',
    items: [
      {
        q: 'React bir framework müdür?',
        a: 'Hayır, React bir kütüphanedir (library). Sadece kullanıcı arayüzü katmanına odaklanır. Yönlendirme (routing) veya veri yönetimi için ek kütüphaneler kullanılır.',
      },
      {
        q: 'Öğrenmek için JavaScript bilmek şart mı?',
        a: 'Kesinlikle! React, JavaScript üzerine kuruludur. Modern JavaScript (ES6+) özelliklerine hakim olmak React öğrenme sürecini çok hızlandırır.',
      },
    ],
  },
  {
    type: 'realLife',
    emoji: '🍦',
    concept: 'Bileşen (Component) Yapısı',
    analogy: 'Bileşenleri dondurma dükkanındaki dondurma topları gibi düşünebilirsin. Her topun (bileşen) kendi aroması ve rengi vardır. Bir külahın (uygulama) üzerine farklı topları (bileşenleri) üst üste dizebilirsin. Külahın yapısı değişmeden sadece bir topu değiştirebilir veya ekleyebilirsin. İşte React bu dondurma toplarını yönetmeni sağlar!',
  },
];

export const articleLesson1EN: ArticleSection[] = [
  {
    type: 'h2',
    id: 'what-is-react',
    text: 'What is React?',
  },
  {
    type: 'p',
    text: 'React is a JavaScript library developed by Meta (Facebook) for building user interfaces. It is not a full framework by itself, but together with the ecosystem (React Router, state libraries, testing tools) you can build production-grade apps.',
  },
  {
    type: 'p',
    text: 'The skill you train most with React is decomposition: breaking a big screen into small, purposeful components—cart, product row, filters, header—each with a clear boundary. That modularity improves readability and lets teams work in parallel with fewer merge conflicts.',
  },
  {
    type: 'h2',
    id: 'why-react',
    text: 'Why React?',
  },
  {
    type: 'p',
    text: 'React helps you split web apps into small, reusable components. Each component can manage its own state, and changes flow to the screen automatically. That keeps large apps maintainable. The same mental model extends to React Native and similar environments.',
  },
  {
    type: 'recap',
    title: '⚡ Quick recap',
    cards: [
      {
        emoji: '⚡',
        title: 'Fast',
        text: 'With the Virtual DOM, only what changed gets updated.',
      },
      {
        emoji: '🧩',
        title: 'Component-based',
        text: 'Build big UIs from small, composable pieces.',
      },
      {
        emoji: '🔁',
        title: 'Reusable',
        text: 'Write once, reuse everywhere.',
      },
    ],
  },
  { type: 'divider' },
  {
    type: 'h2',
    id: 'first-app',
    text: 'Your first React app',
  },
  {
    type: 'p',
    text: 'In modern projects the entry file is often main.tsx (or main.jsx). You attach to a root DOM node with createRoot and render your root component.',
  },
  {
    type: 'p',
    text: 'On the first render React reconciles its virtual tree with the real DOM; later updates touch only what changed. Picking the correct mount node (usually #root) and starting from one root component matters. The sample below follows: import modules → define App → create a root → render to the screen.',
  },
  {
    type: 'codeBlock',
    title: 'TSX',
    lang: 'tsx',
    code: FIRST_APP_EN,
    empathyOverrides: [
      { line: 0, tr: 'Dosyanın amacını anlatır; çalışmaz.', en: 'Explains the file purpose; not executed.' },
      { line: 1, tr: 'UI parçaları için React çekirdeği.', en: 'React core for UI (JSX).' },
      { line: 2, tr: 'Tarayıcı DOM’una köprü.', en: 'Bridges React to the browser DOM.' },
      { line: 4, tr: 'Görünen ağaç buradan başlar.', en: 'Your visible UI tree starts here.' },
      { line: 8, tr: '#root kökü.', en: 'React root on the #root element in HTML.' },
      { line: 9, tr: 'App’i ekrana basar.', en: 'Paints App; further updates come from state.' },
    ],
  },
  {
    type: 'callout',
    variant: 'info',
    title: 'Note',
    text: 'React apps are commonly bootstrapped with Vite or Create React App. With TypeScript you use .tsx files so JSX and types work together.',
  },
  {
    type: 'h2',
    id: 'props-example',
    text: 'Props example',
  },
  {
    type: 'p',
    text: 'Props pass data from parent to child. They parameterize your UI so the same component can render with different inputs.',
  },
  {
    type: 'codeBlock',
    title: 'TSX',
    lang: 'tsx',
    code: PROPS_EN,
  },
  {
    type: 'tryIt',
    title: 'Try it Yourself',
    subtitle: "What is React — HTML/CSS/JS sandbox (W3Schools-style 'Try it Yourself')",
    initialDocument: LIVE_HTML_EN,
  },
  {
    type: 'faq',
    items: [
      {
        q: 'Is React a framework?',
        a: 'No, React is a library. It focuses only on the UI layer. Additional libraries are used for routing or state management.',
      },
      {
        q: 'Do I need to know JavaScript first?',
        a: 'Absolutely! React is built on JavaScript. Mastering modern JavaScript (ES6+) features will greatly accelerate your React learning journey.',
      },
    ],
  },
  {
    type: 'realLife',
    emoji: '🍦',
    concept: 'Component Structure',
    analogy: 'Think of components like ice cream scoops in a shop. Each scoop (component) has its own flavor and color. You can stack different scoops (components) on top of a cone (application). You can change or add just one scoop without changing the cone structure. React lets you manage these ice cream scoops!',
  },
];
