import type { Lesson } from '../types';
import { articleLesson1EN, articleLesson1TR } from './articleLesson1';
import { articleLesson2EN, articleLesson2TR } from './articleLesson2';
import { articleLesson3EN, articleLesson3TR } from './articleLesson3';
import { articleLesson4EN, articleLesson4TR } from './articleLesson4';
import { articleLesson5EN, articleLesson5TR } from './articleLesson5';
import { projectDigitalCardEN, projectDigitalCardTR } from './projectDigitalCard';
import { projectColorLabEN, projectColorLabTR } from './projectColorLab';

export const lessons: Lesson[] = [
  {
    id: 'l1',
    slug: 'intro-to-react',
    difficulty: 'beginner',
    tr: {
      title: 'React\'e Giriş',
      description: 'Modern web geliştirmenin temelleri ve React neden var?',
      article: articleLesson1TR,
      content: 'React, Facebook (Meta) tarafından geliştirilen kullanıcı arayüzleri oluşturmak için kullanılan bir JavaScript kütüphanesidir. Bileşen tabanlı yapısı sayesinde karmaşık UI\'ları küçük, yönetilebilir parçalara ayırmamızı sağlar. Sanal DOM (Virtual DOM) kullanarak yüksek performans sunar.',
      codeExample: 'const App = () => {\n  return <h1>Merhaba React!</h1>;\n};',
      quiz: [
        {
          id: 'q1-1',
          question: 'React hangi şirket tarafından geliştirilmiştir?',
          options: ['Google', 'Microsoft', 'Meta (Facebook)', 'Apple'],
          correctAnswer: 2,
          explanation: 'React, Meta (eski adıyla Facebook) tarafından geliştirilmiştir.',
          hints: {
            tr: [
              'Soru “kim geliştirdi?” diye soruyor; tarayıcı veya IDE üreticisi değil.',
              'Instagram ve Facebook ile aynı şirket grubunu düşün.',
              'Eski adı “Facebook” olarak geçen seçenek doğru yönde.',
            ],
            en: [
              'The question asks who created React, not who makes browsers.',
              'Think about the company behind Facebook and Instagram.',
              'The option that mentions Meta / Facebook points the right way.',
            ],
          },
        }
      ]
    },
    en: {
      title: 'Intro to React',
      description: 'Basics of modern web development and why React exists.',
      article: articleLesson1EN,
      content: 'React is a JavaScript library for building user interfaces, developed by Meta. Its component-based architecture allows us to break down complex UIs into small, manageable pieces. It uses Virtual DOM for high performance.',
      codeExample: 'const App = () => {\n  return <h1>Hello React!</h1>;\n};',
      quiz: [
        {
          id: 'q1-1-en',
          question: 'Which company developed React?',
          options: ['Google', 'Microsoft', 'Meta (Facebook)', 'Apple'],
          correctAnswer: 2,
          explanation: 'React was developed by Meta (formerly Facebook).',
          hints: {
            tr: [
              'Soru “kim geliştirdi?” diye soruyor; tarayıcı veya IDE üreticisi değil.',
              'Instagram ve Facebook ile aynı şirket grubunu düşün.',
              'Eski adı “Facebook” olarak geçen seçenek doğru yönde.',
            ],
            en: [
              'The question asks who created React, not who makes browsers.',
              'Think about the company behind Facebook and Instagram.',
              'The option that mentions Meta / Facebook points the right way.',
            ],
          },
        }
      ]
    }
  },
  {
    id: 'l2',
    slug: 'jsx-fundamentals',
    difficulty: 'beginner',
    tr: {
      title: 'JSX Temelleri',
      description: 'JavaScript içinde HTML yazmak mı? Evet!',
      article: articleLesson2TR,
      content: 'JSX (JavaScript XML), JavaScript dosyaları içinde HTML benzeri yapılar yazmamıza olanak tanır. JSX bir zorunluluk değildir ama kodun okunabilirliğini artırır. Babel gibi araçlar JSX\'i tarayıcının anlayacağı React.createElement() çağrılarına dönüştürür.',
// ... and so on for others
      codeExample: 'const element = <h1 className="title">Merhaba Dünya</h1>;',
      quiz: [
        {
          id: 'q2-1',
          question: 'JSX\'te "class" yerine hangi öznitelik kullanılır?',
          options: ['class', 'className', 'id', 'style'],
          correctAnswer: 1,
          explanation: 'JavaScript\'te "class" kelimesi ayrılmış bir kelime olduğu için JSX\'te className kullanılır.',
          hints: {
            tr: [
              'JSX aslında JavaScript içinde; `class` kelimesi JS’te özel anlam taşır.',
              'HTML’deki `class` özniteliğinin JSX karşılığı genelde camelCase ile yazılır.',
              'İsimde “Name” geçen seçenek JSX dünyasında standarttır.',
            ],
            en: [
              'JSX lives inside JavaScript; `class` is a reserved word in JS.',
              'Look for the JSX-friendly version of the HTML `class` attribute.',
              'The option with “Name” in it is the common JSX convention.',
            ],
          },
        }
      ]
    },
    en: {
      title: 'JSX Fundamentals',
      description: 'Writing HTML inside JavaScript? Yes!',
      article: articleLesson2EN,
      content: 'JSX (JavaScript XML) allows us to write HTML-like structures within JavaScript files. While not required, it improves code readability. Tools like Babel transform JSX into React.createElement() calls.',
      codeExample: 'const element = <h1 className="title">Hello World</h1>;',
      quiz: [
        {
          id: 'q2-1-en',
          question: 'Which attribute is used instead of "class" in JSX?',
          options: ['class', 'className', 'id', 'style'],
          correctAnswer: 1,
          explanation: 'Since "class" is a reserved keyword in JavaScript, JSX uses className.',
          hints: {
            tr: [
              'JSX aslında JavaScript içinde; `class` kelimesi JS’te özel anlam taşır.',
              'HTML’deki `class` özniteliğinin JSX karşılığı genelde camelCase ile yazılır.',
              'İsimde “Name” geçen seçenek JSX dünyasında standarttır.',
            ],
            en: [
              'JSX lives inside JavaScript; `class` is a reserved word in JS.',
              'Look for the JSX-friendly version of the HTML `class` attribute.',
              'The option with “Name” in it is the common JSX convention.',
            ],
          },
        }
      ]
    }
  },
  {
    id: 'l3',
    slug: 'components-props',
    difficulty: 'beginner',
    tr: {
      title: 'Bileşenler ve Props',
      description: 'Yeniden kullanılabilir UI parçaları oluşturma.',
      article: articleLesson3TR,
      content: 'Bileşenler (Components), React uygulamasının yapı taşlarıdır. Props (Properties), bir bileşene dışarıdan veri aktarmak için kullanılır. Props salt-okunurdur (read-only), yani bir bileşen kendisine gelen props değerini değiştiremez.',
      codeExample: 'function Welcome(props) {\n  return <h1>Merhaba, {props.name}</h1>;\n}\n\n// Kullanımı\n<Welcome name="Ahmet" />',
      quiz: [
        {
          id: 'q3-1',
          question: 'Props hakkında hangisi doğrudur?',
          options: ['Props değiştirilebilir', 'Props sadece dışarıdan veri alır', 'Props bir bileşenin iç durumudur', 'Bileşenler props olmadan çalışmaz'],
          correctAnswer: 1,
          explanation: 'Props, üst bileşenden alt bileşene veri aktarmak için kullanılır ve salt-okunurdur.',
          hints: {
            tr: [
              'Props “dışarıdan gelen parametreler” gibi düşünülür.',
              'State ile karıştırma: state bileşen içinde güncellenir, props çocuk tarafından yeniden atanmaz.',
              '“Salt okunur” ve “dışarıdan” kelimeleri doğru şıkta bir arada.',
            ],
            en: [
              'Treat props like parameters passed into a child.',
              'Do not confuse with state: state can be updated inside the component.',
              'Look for “read-only” / “from outside” wording.',
            ],
          },
        }
      ]
    },
    en: {
      title: 'Components and Props',
      description: 'Creating reusable UI parts.',
      article: articleLesson3EN,
      content: 'Components are the building blocks of a React application. Props (Properties) are used to pass data to a component from outside. Props are read-only; a component cannot modify the props it receives.',
      codeExample: 'function Welcome(props) {\n  return <h1>Hello, {props.name}</h1>;\n}\n\n// Usage\n<Welcome name="John" />',
      quiz: [
        {
          id: 'q3-1-en',
          question: 'Which is true about Props?',
          options: ['Props are mutable', 'Props only receive data from outside', 'Props are internal state', 'Components cannot work without props'],
          correctAnswer: 1,
          explanation: 'Props are used to pass data from parent to child and are read-only.',
          hints: {
            tr: [
              'Props “dışarıdan gelen parametreler” gibi düşünülür.',
              'State ile karıştırma: state bileşen içinde güncellenir, props çocuk tarafından yeniden atanmaz.',
              '“Salt okunur” ve “dışarıdan” kelimeleri doğru şıkta bir arada.',
            ],
            en: [
              'Treat props like parameters passed into a child.',
              'Do not confuse with state: state can be updated inside the component.',
              'Look for “read-only” / “from outside” wording.',
            ],
          },
        }
      ]
    }
  },
  {
    id: 'l4',
    slug: 'state-usestate',
    difficulty: 'beginner',
    tr: {
      title: 'State ve useState',
      description: 'Bileşenlerin hafızası: Durum yönetimi.',
      article: articleLesson4TR,
      content: 'State (durum), bir bileşenin zaman içinde değişebilen verilerini tutar. useState hook\'u, fonksiyonel bileşenlere state eklememizi sağlar. State her değiştiğinde React bileşeni otomatik olarak yeniden render eder. Bu sayede kullanıcı arayüzü her zaman güncel veriyi gösterir.',
      codeExample: 'const [count, setCount] = useState(0);\n\nreturn (\n  <button onClick={() => setCount(count + 1)}>\n    Sayaç: {count}\n  </button>\n);',
      quiz: [{ id: 'q4-1', question: 'useState fonksiyonu ne döndürür?', options: ['Sadece veri', 'Sadece fonksiyon', 'Bir dizi (değer ve güncelleyici)', 'Hiçbir şey'], correctAnswer: 2, explanation: 'useState, mevcut değeri ve onu güncellemek için bir fonksiyon içeren bir dizi döndürür.', hints: { tr: ['Hook’lar genelde iki parçalı bir API verir: okuma + yazma.', 'Köşeli parantez ile parçalama `const [a,setA] = ...` desenini düşün.', 'Dizi / tuple benzeri yapı doğru cevapta geçer.'], en: ['Hooks often return a read value plus a writer.', 'Think about `const [x, setX] = useState(...)`.', 'The correct choice mentions an array/tuple-like structure.'] } }]
    },
    en: {
      title: 'State and useState',
      description: 'The memory of components: State management.',
      article: articleLesson4EN,
      content: 'State holds data that can change over time within a component. The useState hook allows us to add state to functional components. Whenever state changes, React automatically re-renders the component, ensuring the UI always displays the current data.',
      codeExample: 'const [count, setCount] = useState(0);\n\nreturn (\n  <button onClick={() => setCount(count + 1)}>\n    Count: {count}\n  </button>\n);',
      quiz: [{ id: 'q4-1-en', question: 'What does useState return?', options: ['Only data', 'Only a function', 'An array (value and updater)', 'Nothing'], correctAnswer: 2, explanation: 'useState returns an array containing the current value and a function to update it.', hints: { tr: ['Hook’lar genelde iki parçalı bir API verir: okuma + yazma.', 'Köşeli parantez ile parçalama `const [a,setA] = ...` desenini düşün.', 'Dizi / tuple benzeri yapı doğru cevapta geçer.'], en: ['Hooks often return a read value plus a writer.', 'Think about `const [x, setX] = useState(...)`.', 'The correct choice mentions an array/tuple-like structure.'] } }]
    }
  },
  {
    id: 'l5',
    slug: 'useeffect-hook',
    difficulty: 'intermediate',
    tr: {
      title: 'useEffect Hook',
      description: 'Yan etkileri (Side Effects) yönetmek.',
      article: articleLesson5TR,
      content: 'useEffect hook\'u, bileşen render edildikten sonra çalışması gereken işlemleri (API çağrıları, abonelikler, manuel DOM değişiklikleri) yönetmek için kullanılır. Bağımlılık dizisi (dependency array) ile ne zaman çalışacağı kontrol edilebilir. Boş dizi [] verilirse sadece bileşen ilk yüklendiğinde çalışır.',
      codeExample: 'useEffect(() => {\n  console.log("Bileşen yüklendi");\n  return () => console.log("Bileşen kaldırıldı");\n}, []);',
      quiz: [{ id: 'q5-1', question: 'useEffect içinde geri dönülen (return) fonksiyon ne işe yarar?', options: ['Veriyi kaydeder', 'Temizlik (Cleanup) yapar', 'Sayfayı yeniler', 'Hata fırlatır'], correctAnswer: 1, explanation: 'useEffect içindeki return fonksiyonu, bileşen kaldırıldığında veya etki tekrar çalışmadan önce temizlik işlemleri için kullanılır.', hints: { tr: ['Abonelikleri veya zamanlayıcıları kapatmak için kullanılır.', 'Unmount veya yeniden çalışmadan hemen önce çalışır.', '“Cleanup / temizlik” anahtar kelimesi doğru şıkta.'], en: ['Used to unsubscribe timers/listeners.', 'Runs on unmount or before the effect re-runs.', 'Look for “cleanup” wording.'] } }]
    },
    en: {
      title: 'useEffect Hook',
      description: 'Managing Side Effects.',
      article: articleLesson5EN,
      content: 'The useEffect hook is used for operations that need to run after rendering (API calls, subscriptions, manual DOM changes). You can control when it runs using the dependency array. If an empty array [] is provided, it runs only once when the component mounts.',
      codeExample: 'useEffect(() => {\n  console.log("Component mounted");\n  return () => console.log("Component unmounted");\n}, []);',
      quiz: [{ id: 'q5-1-en', question: 'What is the purpose of the return function inside useEffect?', options: ['Saves data', 'Performs cleanup', 'Refreshes page', 'Throws error'], correctAnswer: 1, explanation: 'The return function inside useEffect is used for cleanup when the component unmounts or before the effect runs again.', hints: { tr: ['Abonelikleri veya zamanlayıcıları kapatmak için kullanılır.', 'Unmount veya yeniden çalışmadan hemen önce çalışır.', '“Cleanup / temizlik” anahtar kelimesi doğru şıkta.'], en: ['Used to unsubscribe timers/listeners.', 'Runs on unmount or before the effect re-runs.', 'Look for “cleanup” wording.'] } }]
    }
  },
];


const titlesTR = [
  'Event Yönetimi', 'Conditional Rendering', 'Lists ve Keys', 
  'Formlar ve Controlled Components', 'State Lifting', 'useContext Hook',
  'useReducer Hook', 'useMemo ve useCallback', 'useRef Hook', 'Custom Hooks',
  'Fragments', 'Portals', 'Error Boundaries', 'Higher-Order Components', 
  'Render Props', 'Context API Detayları', 'React Router', 'Veri Çekme (Fetch)',
  'Performans Optimizasyonu', 'React Testing', 'React Deployment'
];

const titlesEN = [
  'Event Handling', 'Conditional Rendering', 'Lists and Keys',
  'Forms and Controlled Components', 'Lifting State Up', 'useContext Hook',
  'useReducer Hook', 'useMemo and useCallback', 'useRef Hook', 'Custom Hooks',
  'Fragments', 'Portals', 'Error Boundaries', 'Higher-Order Components',
  'Render Props', 'Context API in Depth', 'React Router', 'Data Fetching',
  'Performance Optimization', 'React Testing', 'React Deployment'
];

const detailedDescriptionsTR: Record<string, string> = {
  'Event Yönetimi': 'Kullanıcı etkileşimlerini (tıklama, yazma, form gönderme) yakalamak ve işlemek. React\'te eventler camelCase ile yazılır ve doğrudan JavaScript fonksiyonları atanır.',
  'Conditional Rendering': 'Belirli durumlara (if/else, ternary operator) göre farklı UI parçalarını ekrana basma teknikleri. && operatörü ve mantıksal sorguların kullanımı.',
  'Lists ve Keys': 'Dizilerdeki verileri map() fonksiyonu ile listelemek ve React\'in performans için her öğeye benzersiz bir "key" propu istemesi.',
  'Formlar ve Controlled Components': 'Input değerlerini React state\'i ile senkronize tutmak. Form verilerinin tek bir doğrudan (single source of truth) yönetilmesi.',
  'State Lifting': 'Aynı veriye ihtiyaç duyan iki alt bileşenin ortak verisini en yakın ortak üst bileşene taşıma prensibi.',
  'useContext Hook': 'Prop drilling (propsları en alt katmana kadar elle taşıma) sorununu çözmek için veriyi global bir katmandan tüm bileşenlere ulaştırma.',
  'useReducer Hook': 'Karmaşık state mantığını yönetmek için Redux benzeri bir yapı sunar. State değişimlerini "dispatch" ve "action" kavramları ile kontrol eder.',
  'useMemo ve useCallback': 'Gereksiz render işlemlerini engellemek için değerleri ve fonksiyonları hafızaya alma (memoization) teknikleri.',
  'useRef Hook': 'DOM elementlerine doğrudan erişmek veya renderlar arasında değişmeyen fakat renderı tetiklemeyen değerleri saklamak.',
  'Custom Hooks': 'Bileşenler arası mantıksal kodları (logic) ayırıp kendi "use" ile başlayan fonksiyonlarımızı yazarak kodu temizleme.',
  'Fragments': 'DOM\'a ekstra düğüm eklemeden birden fazla öğeyi gruplamak için kullanılan <></> veya <Fragment> yapısı.',
  'Portals': 'Bileşenleri kendi DOM hiyerarşisinin dışındaki (örneğin body\'nin en sonuna) bir yere render etme tekniği.',
  'Error Boundaries': 'Bir bileşen ağacında hata oluştuğunda tüm uygulamanın çökmesini engelleyip kullanıcıya hata mesajı gösteren özel bileşenler.',
  'Higher-Order Components': 'Bir bileşeni alıp yeni bir bileşen döndüren, kod tekrarını azaltan ileri seviye bir desen.',
  'Render Props': 'Bileşenler arası kod paylaşımı için kullanılan, prop olarak bir fonksiyon geçirme tekniği.',
  'Context API Detayları': 'Context\'in sadece basit veriler için değil, uygulama genelindeki tema, kullanıcı oturumu gibi kritik veriler için derinlemesine kullanımı.',
  'React Router': 'Tek sayfalı uygulamalarda (SPA) sayfalar arası geçişi, URL yönetimini ve dinamik rotaları yönetmek.',
  'Veri Çekme (Fetch)': 'useEffect içinde API çağrıları yapmak, yüklenme (loading) ve hata (error) durumlarını state ile yönetmek.',
  'Performans Optimizasyonu': 'React.memo, windowing, lazy loading gibi tekniklerle uygulamanın hızını ve tepki süresini artırma yöntemleri.',
  'React Testing': 'Jest ve React Testing Library kullanarak bileşenlerin doğru çalıştığını otomatik testlerle doğrulama.',
  'React Deployment': 'Hazırlanan React uygulamasını Vercel, Netlify veya GitHub Pages gibi platformlarda canlıya alma süreci.'
};

const detailedDescriptionsEN: Record<string, string> = {
  'Event Handling': 'Capturing and processing user interactions like clicks, typing, and form submissions. Events in React are camelCased and assigned directly as JS functions.',
  'Conditional Rendering': 'Techniques to render different UI parts based on specific conditions (if/else, ternary). Using the && operator and logical queries.',
  'Lists and Keys': 'Rendering data from arrays using map() and React\'s requirement of a unique "key" prop for each item to ensure performance.',
  'Forms and Controlled Components': 'Keeping input values synchronized with React state. Managing form data from a single source of truth.',
  'Lifting State Up': 'The principle of moving shared state between two sibling components to their closest common ancestor.',
  'useContext Hook': 'Solving prop drilling issues by making data available through a global layer accessible to all components.',
  'useReducer Hook': 'Provides a Redux-like structure for managing complex state logic. Controls state changes via "dispatch" and "action" concepts.',
  'useMemo and useCallback': 'Memoization techniques to cache values and functions to prevent unnecessary re-renders.',
  'useRef Hook': 'Direct access to DOM elements or storing values that persist across renders but don\'t trigger a new render.',
  'Custom Hooks': 'Extracting shared logic into reusable functions starting with "use" to keep the codebase clean and modular.',
'Fragments': 'The <></> or <Fragment> syntax used to group multiple elements without adding extra nodes to the DOM.',
  'Portals': 'A technique to render components into a DOM node that exists outside the hierarchy of the parent component.',
  'Error Boundaries': 'Special components that catch JavaScript errors anywhere in their child component tree and display a fallback UI.',
  'Higher-Order Components': 'An advanced pattern that takes a component and returns a new component, reducing code duplication.',
  'Render Props': 'A technique for sharing code between components using a prop whose value is a function.',
  'Context API in Depth': 'Deep dive into using Context for critical application-wide data like themes, user sessions, and global state.',
  'React Router': 'Managing page transitions, URL parameters, and dynamic routing in Single Page Applications (SPA).',
  'Data Fetching': 'Making API calls inside useEffect and managing loading and error states using React state.',
  'Performance Optimization': 'Methods to boost app speed using React.memo, windowing, lazy loading, and other advanced techniques.',
  'React Testing': 'Verifying component correctness using automated tests with Jest and React Testing Library.',
  'React Deployment': 'The process of shipping your React application to production using platforms like Vercel, Netlify, or GitHub Pages.'
};

titlesTR.forEach((title, i) => {
  const descTR = detailedDescriptionsTR[title] || `${title} konusunun detaylı anlatımı.`;
  const titleEN = titlesEN[i];
  const descEN = detailedDescriptionsEN[titleEN] || `Detailed explanation of ${titleEN}.`;
  
  // Create a unique live sandbox content for each lesson
  const getLiveHTML = (t: string) => {
    const color = i % 2 === 0 ? '#4f46e5' : '#10b981';
    const bg = i % 2 === 0 ? '#f0f9ff' : '#f0fdf4';
    return `<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: sans-serif; padding: 25px; background: ${bg}; display: flex; justify-content: center; }
    .lab-card { background: white; padding: 30px; border-radius: 16px; box-shadow: 0 4px 20px rgba(0,0,0,0.08); border-left: 6px solid ${color}; max-width: 400px; }
    h2 { color: ${color}; margin-top: 0; font-size: 1.4rem; }
    .btn { background: ${color}; color: white; border: none; padding: 10px 18px; border-radius: 8px; cursor: pointer; font-weight: 600; margin-top: 15px; }
    #result { margin-top: 15px; font-weight: 700; color: #334155; padding: 10px; background: #f8fafc; border-radius: 6px; display: none; }
  </style>
</head>
<body>
  <div class="lab-card">
    <h2>${t} Laboratuvarı 🧪</h2>
    <p>Bu alan ${t} kavramını canlı ortamda test etmen için hazırlandı.</p>
    <button class="btn" onclick="document.getElementById('result').style.display='block'; document.getElementById('result').textContent='Aksiyon tetiklendi: ${t} simüle ediliyor...'">
      Konuyu Test Et
    </button>
    <div id="result"></div>
  </div>
</body>
</html>`;
  };

  lessons.push({
    id: `l${i + 6}`,
    slug: titlesEN[i].toLowerCase().replace(/ /g, '-'),
    difficulty: i < 5 ? 'beginner' : i < 15 ? 'intermediate' : 'advanced',
    tr: {
      title,
      description: descTR,
      article: [
        { type: 'h2', text: `${title} Hakkında Her Şey` },
        { type: 'p', text: `${title}, React geliştirme sürecinde ${i < 10 ? 'temel' : 'ileri seviye'} bir öneme sahiptir. ${descTR}` },
        { type: 'callout', variant: 'info', title: 'Neden Önemli?', text: `${title} konusuna hakim olmak, uygulamanızın ${i % 3 === 0 ? 'performansını' : i % 3 === 1 ? 'okunabilirliğini' : 'ölçeklenebilirliğini'} doğrudan artırır.` },
        { type: 'tryIt', title: `${title} Deneyimi`, subtitle: 'Canlı sandbox alanında pratik yap.', initialDocument: getLiveHTML(title) }
      ],
      content: `${title}, modern React geliştirme sürecinde hayati bir öneme sahiptir. Bu bölümde ${title} kavramını derinlemesine inceleyecek, pratik kullanım örneklerini görecek ve gerçek hayat senaryolarında nasıl uygulandığını öğreneceğiz.`,
      codeExample: `// ${title} örneği\nimport React from 'react';\n\nfunction ${titleEN.replace(/ /g, '')}Feature() {\n  return <div>${title} özelliği aktif!</div>;\n}`,
      quiz: [{ id: `q${i+6}-1`, question: `${title} kullanımı neden önemlidir?`, options: ['Daha hızlı yazmak için', 'Kodun okunabilirliğini ve performansını artırmak için', 'Sadece CSS için', 'Veri tabanı bağlantısı için'], correctAnswer: 1, explanation: `${title} kullanımı sayesinde kodumuz daha modüler, performanslı ve bakımı kolay bir hale gelir.` }]
    },
    en: {
      title: titleEN,
      description: descEN,
      article: [
        { type: 'h2', text: `All About ${titleEN}` },
        { type: 'p', text: `${titleEN} is a ${i < 10 ? 'fundamental' : 'advanced'} concept in React. ${descEN}` },
        { type: 'tryIt', title: `${titleEN} Experience`, subtitle: 'Practice in the live sandbox.', initialDocument: getLiveHTML(titleEN) }
      ],
      content: `${titleEN} is vital in modern React development. In this section, we will examine the concept of ${titleEN} in depth and see how it works in practice.`,
      codeExample: `// ${titleEN} example\nimport React from 'react';\n\nfunction ${titleEN.replace(/ /g, '')}Feature() {\n  return <div>${titleEN} feature enabled!</div>;\n}`,
      quiz: [{ id: `q${i+6}-1-en`, question: `Why is ${titleEN} usage important?`, options: ['To write faster', 'To improve code readability and performance', 'Only for CSS', 'For database connection'], correctAnswer: 1, explanation: `Using ${titleEN} makes our code more modular, performant, and easier to maintain.` }]
    }
  });
});

lessons.push(
  {
    id: 'p1',
    slug: 'mini-project-1',
    difficulty: 'beginner',
    tr: {
      title: 'Proje: Dijital Kartvizit',
      description: 'Bileşenler ve Props kullanarak ilk projenizi geliştirin.',
      article: projectDigitalCardTR,
      content: 'Bu projede öğrendiğimiz temel kavramları (Components, Props) kullanarak gerçek bir uygulama geliştiriyoruz.',
      codeExample: '// ProfileCard örneği\n<ProfileCard name="Yasemin" title="Developer" />',
      quiz: [{ id: 'pq1-1', question: 'Birden fazla kişiye kart oluşturmak için ne yapmalıyız?', options: ['Yeni dosya açmak', 'Aynı bileşeni farklı propslarla çağırmak', 'CSS dosyasını kopyalamak', 'React\'i baştan kurmak'], correctAnswer: 1, explanation: 'Bileşen tabanlı mimarinin temel amacı aynı yapıyı farklı verilerle tekrar kullanmaktır.' }]
    },
    en: {
      title: 'Project: Digital Card',
      description: 'Build your first project using Components and Props.',
      article: projectDigitalCardEN,
      content: 'Let\'s build a real application using the core concepts we\'ve learned.',
      codeExample: '// ProfileCard example\n<ProfileCard name="Jane" title="Developer" />',
      quiz: [{ id: 'pq1-1-en', question: 'How do we create cards for multiple people?', options: ['Create new files', 'Call the same component with different props', 'Copy CSS files', 'Reinstall React'], correctAnswer: 1, explanation: 'The main goal of component-based architecture is to reuse the same structure with different data.' }]
    }
  },
  {
    id: 'p2',
    slug: 'mini-project-2',
    difficulty: 'beginner',
    tr: {
      title: 'Proje: Renk Laboratuvarı',
      description: 'State ve Event yönetimi ile interaktif bir lab yapın.',
      article: projectColorLabTR,
      content: 'State (durum) ve onClick gibi eventleri kullanarak kullanıcıyla etkileşime giren bir uygulama geliştiriyoruz.',
      codeExample: 'const [color, setColor] = useState("red");',
      quiz: [{ id: 'pq2-1', question: 'State güncellendiğinde React ne yapar?', options: ['Sayfayı yeniler', 'Bileşeni tekrar render eder', 'Hiçbir şey yapmaz', 'Hata verir'], correctAnswer: 1, explanation: 'State her değiştiğinde React ilgili bileşeni otomatik olarak tekrar render ederek UI\'yı günceller.' }]
    },
    en: {
      title: 'Project: Color Lab',
      description: 'Build an interactive lab with State and Event management.',
      article: projectColorLabEN,
      content: 'Develop an app that interacts with the user using State and events like onClick.',
      codeExample: 'const [color, setColor] = useState("red");',
      quiz: [{ id: 'pq2-1-en', question: 'What does React do when state updates?', options: ['Refreshes page', 'Re-renders the component', 'Does nothing', 'Throws error'], correctAnswer: 1, explanation: 'Whenever state changes, React automatically re-renders the relevant component to update the UI.' }]
    }
  }
);
