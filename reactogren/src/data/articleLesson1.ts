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
    body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; padding: 30px; background: #f0f4f8; }
    .hero-card { 
      background: white; border-radius: 20px; padding: 40px; 
      box-shadow: 0 15px 35px rgba(0,0,0,0.1); 
      max-width: 450px; text-align: center; border-top: 8px solid #4f46e5;
    }
    h1 { color: #1e293b; margin-top: 0; }
    p { color: #64748b; font-size: 1.1rem; }
    .btn-action { 
      background: linear-gradient(135deg, #4f46e5, #0ea5e9); 
      color: white; border: none; padding: 12px 24px; 
      border-radius: 12px; cursor: pointer; font-weight: 700;
      transition: transform 0.2s;
    }
    .btn-action:hover { transform: scale(1.05); }
    #status { margin-top: 20px; padding: 10px; border-radius: 8px; font-weight: bold; display: none; }
    .success { background: #dcfce7; color: #15803d; display: block !important; }
  </style>
</head>
<body>
  <div class="hero-card">
    <h1>Modern React Dünyası ⚛️</h1>
    <p>Bileşen tabanlı düşünmeye hazır mısın? Bu kart aslında bir React bileşenidir.</p>
    <button class="btn-action" onclick="document.getElementById('status').textContent='Yolculuk Başladı! 🚀'; document.getElementById('status').className='success'">
      Keşfetmeye Başla
    </button>
    <div id="status"></div>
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
    text: 'React Nedir? Modern Webin Mimarı',
  },
  {
    type: 'p',
    text: 'React, Facebook (Meta) tarafından geliştirilen ve günümüzde web dünyasının standartlarını belirleyen, kullanıcı arayüzleri (UI) oluşturmak için kullanılan bir JavaScript kütüphanesidir. React bir "framework" (çatı) olmaktan ziyade, sadece görünüm (view) katmanına odaklanan bir kütüphanedir. Ancak zengin ekosistemi sayesinde devasa ölçekli uygulamalar geliştirmek için vazgeçilmez bir araçtır.',
  },
  {
    type: 'p',
    text: 'React’i öğrenirken aslında yeni bir düşünme biçimi kazanırsınız: "Deklaratif Programlama". Siz ekranın neye benzemesi gerektiğini söylersiniz, React ise o görüntüyü oluşturmak için gereken tüm karmaşık işlemleri arka planda sizin yerinize halleder. Bu sayede kodunuz daha okunabilir, bakımı kolay ve hatasız olur.',
  },
  {
    type: 'h2',
    id: 'core-concepts',
    text: 'Temel Kavramlar: Bileşenler ve Sanal DOM',
  },
  {
    type: 'p',
    text: 'React\'in en büyük gücü bileşen tabanlı (component-based) yapısıdır. Bir web sayfasını kocaman bir blok olarak değil, Lego parçaları gibi birleşen küçük bileşenler olarak görürsünüz. Her bileşen kendi sorumluluğunu taşır, kendi verisini yönetir ve diğerlerinden bağımsız olarak geliştirilebilir.',
  },
  {
    type: 'p',
    text: 'Buna ek olarak Sanal DOM (Virtual DOM) teknolojisi sayesinde React, tarayıcıda sadece değişen kısımları güncelleyerek muazzam bir hız sunar. Tüm sayfayı yenilemek yerine sadece güncellenmesi gereken minik bir parçayı değiştirir.',
  },
  {
    type: 'recap',
    title: '⚡ React\'in Altın Kuralları',
    cards: [
      {
        emoji: '🧩',
        title: 'Bileşen Odaklı',
        text: 'Arayüzü bağımsız, tekrar kullanılabilir parçalara bölün.',
      },
      {
        emoji: '⚖️',
        title: 'Deklaratif',
        text: '"Nasıl" yapılacağını değil, sonucun "ne" olacağını tarif edin.',
      },
      {
        emoji: '🚀',
        title: 'Yüksek Performans',
        text: 'Virtual DOM ile gereksiz güncellemelerden kurtulun.',
      },
    ],
  },
  { type: 'divider' },
  {
    type: 'h2',
    id: 'first-app',
    text: 'İlk React Uygulaması ve Giriş Noktası',
  },
  {
    type: 'p',
    text: 'Bir React uygulamasının yolculuğu main.tsx dosyasından başlar. Burada React, tarayıcının gerçek DOM düğümüne (genellikle id\'si "root" olan bir div) tutunur ve uygulamanın en tepesindeki (root) bileşeni ekrana basar.',
  },
  {
    type: 'codeBlock',
    title: 'main.tsx',
    lang: 'tsx',
    code: FIRST_APP_TR,
    empathyOverrides: [
      { line: 0, tr: 'Dosyanın ne yaptığını açıklayan yorum satırı.', en: 'Comment explaining file purpose.' },
      { line: 1, tr: 'React kütüphanesini içeri aktarıyoruz.', en: 'Importing React core.' },
      { line: 2, tr: 'Tarayıcı DOM\'una erişmek için gerekli modül.', en: 'Module for DOM access.' },
      { line: 4, tr: 'Uygulamanın ana kalbi olan App bileşeni.', en: 'Main App component.' },
      { line: 8, tr: 'HTML içindeki #root elemanını yakalıyoruz.', en: 'Selecting #root in HTML.' },
      { line: 9, tr: 'Uygulamayı bu kök eleman içine yerleştiriyoruz.', en: 'Rendering App into the root.' },
    ],
  },
  {
    type: 'callout',
    variant: 'info',
    title: 'Biliyor muydunuz?',
    text: 'React uygulamalarında kullanılan TSX uzantısı, TypeScript ve XML\'in birleşimidir. Bu sayede hem HTML yazar gibi UI tasarlayabilir hem de TypeScript\'in güçlü tip güvenliğinden yararlanabilirsiniz.',
  },
  {
    type: 'faq',
    items: [
      {
        q: 'React öğrenmek için JavaScript şart mı?',
        a: 'Kesinlikle evet! React aslında saf JavaScript üzerine inşa edilmiştir. Modern JavaScript (ES6+) özelliklerini (arrow functions, destructuring, modules) bilmek React yolculuğunuzu çok kolaylaştıracaktır.',
      },
      {
        q: 'Neden bir kütüphane kullanıyoruz?',
        a: 'Geleneksel yöntemlerle (Vanilla JS) karmaşık bir arayüzü yönetmek, veriler değiştikçe sayfayı elle güncellemek çok zordur ve hataya açıktır. React bu süreci otomatiğe bağlar.',
      },
    ],
  },
  {
    type: 'realLife',
    emoji: '🏢',
    concept: 'Bileşen (Component) Mimarisi',
    analogy: 'React bileşenlerini bir şirketteki departmanlar gibi düşünebilirsiniz. Muhasebe, Pazarlama ve Yazılım departmanları bağımsız çalışır ancak bir araya gelerek koca bir şirketi (Uygulama) oluştururlar. Eğer yazılım departmanına yeni bir bilgisayar alınırsa (State değişirse), sadece o departman güncellenir; tüm şirketi baştan kurmanız gerekmez!',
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
