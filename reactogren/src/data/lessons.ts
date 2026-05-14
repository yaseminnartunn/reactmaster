import type { Lesson } from '../types';
import { articleLesson1EN, articleLesson1TR } from './articleLesson1';
import { articleLesson2EN, articleLesson2TR } from './articleLesson2';
import { articleLesson3EN, articleLesson3TR } from './articleLesson3';
import { articleLesson4EN, articleLesson4TR } from './articleLesson4';
import { articleLesson5EN, articleLesson5TR } from './articleLesson5';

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
  }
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

titlesTR.forEach((title, i) => {
  lessons.push({
    id: `l${i + 6}`,
    slug: titlesEN[i].toLowerCase().replace(/ /g, '-'),
    difficulty: i < 5 ? 'beginner' : i < 15 ? 'intermediate' : 'advanced',
    tr: {
      title,
      description: `${title} konusunun detaylı anlatımı.`,
      content: `${title} React\'in en önemli konularından biridir. Bu bölümde temelleri ve ileri seviye kullanımları öğreneceğiz.`,
      codeExample: `// ${title} örneği\nfunction Example() {\n  return <div>{/* Kod buraya */}</div>;\n}`,
      quiz: [{ id: `q${i+6}-1`, question: `${title} nedir?`, options: ['Bir kütüphane', 'Bir React özelliği', 'Bir CSS aracı', 'Bir veri tabanı'], correctAnswer: 1, explanation: 'Bu bir React özelliğidir.' }]
    },
    en: {
      title: titlesEN[i],
      description: `Detailed explanation of ${titlesEN[i]}.`,
      content: `${titlesEN[i]} is one of the most important topics in React. In this section, we will learn the basics and advanced usage.`,
      codeExample: `// ${titlesEN[i]} example\nfunction Example() {\n  return <div>{/* Code here */}</div>;\n}`,
      quiz: [{ id: `q${i+6}-1-en`, question: `What is ${titlesEN[i]}?`, options: ['A library', 'A React feature', 'A CSS tool', 'A database'], correctAnswer: 1, explanation: 'This is a React feature.' }]
    }
  });
});
