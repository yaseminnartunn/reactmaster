export interface ExamQuestion {
  id: string;
  topic: string;
  tr: {
    question: string;
    options: string[];
    correctAnswer: number;
    explanation: string;
  };
  en: {
    question: string;
    options: string[];
    correctAnswer: number;
    explanation: string;
  };
}

export const finalExamQuestions: ExamQuestion[] = [
  {
    id: 'ex1',
    topic: 'Intro',
    tr: {
      question: 'React hangi mimariyi temel alır?',
      options: ['MVC', 'Bileşen Tabanlı', 'Monolitik', 'Procedural'],
      correctAnswer: 1,
      explanation: 'React, arayüzü küçük parçalara bölen bileşen tabanlı bir mimariyi kullanır.'
    },
    en: {
      question: 'Which architecture is React based on?',
      options: ['MVC', 'Component-Based', 'Monolithic', 'Procedural'],
      correctAnswer: 1,
      explanation: 'React uses a component-based architecture that breaks the UI into small pieces.'
    }
  },
  {
    id: 'ex2',
    topic: 'JSX',
    tr: {
      question: 'JSX içinde JavaScript ifadesi yazmak için ne kullanılır?',
      options: ['()', '[]', '{}', '<>'],
      correctAnswer: 2,
      explanation: 'JSX içinde dinamik JS ifadeleri süslü parantez {} içine yazılır.'
    },
    en: {
      question: 'What is used to write a JavaScript expression inside JSX?',
      options: ['()', '[]', '{}', '<>'],
      correctAnswer: 2,
      explanation: 'Dynamic JS expressions are written inside curly braces {} in JSX.'
    }
  },
  {
    id: 'ex3',
    topic: 'State',
    tr: {
      question: 'State güncellendiğinde React ne yapar?',
      options: ['Sayfayı yeniler', 'Bileşeni yeniden render eder', 'Veri tabanına kaydeder', 'Hiçbir şey yapmaz'],
      correctAnswer: 1,
      explanation: 'State her değiştiğinde React, ilgili bileşeni otomatik olarak yeniden render eder.'
    },
    en: {
      question: 'What does React do when state is updated?',
      options: ['Refreshes the page', 'Re-renders the component', 'Saves to database', 'Does nothing'],
      correctAnswer: 1,
      explanation: 'Whenever state changes, React automatically re-renders the relevant component.'
    }
  },
  {
    id: 'ex4',
    topic: 'Props',
    tr: {
      question: 'Props hakkında hangisi yanlıştır?',
      options: ['Salt okunurdur', 'Dışarıdan gelir', 'Bileşen içinde değiştirilebilir', 'Veri aktarımı sağlar'],
      correctAnswer: 2,
      explanation: 'Props bileşen içinde değiştirilemez (immutable).'
    },
    en: {
      question: 'Which of the following is false about Props?',
      options: ['They are read-only', 'They come from outside', 'They can be changed inside the component', 'They provide data transfer'],
      correctAnswer: 2,
      explanation: 'Props cannot be changed (are immutable) inside a component.'
    }
  },
  {
    id: 'ex5',
    topic: 'Hooks',
    tr: {
      question: 'Hook\'lar nerede çağrılmalıdır?',
      options: ['Döngü içinde', 'Koşul (if) içinde', 'Bileşenin en üst seviyesinde', 'Return ifadesinden sonra'],
      correctAnswer: 2,
      explanation: 'Hook\'lar her zaman bileşenin en üst seviyesinde ve koşulsuz çağrılmalıdır.'
    },
    en: {
      question: 'Where should Hooks be called?',
      options: ['Inside a loop', 'Inside a condition (if)', 'At the top level of the component', 'After the return statement'],
      correctAnswer: 2,
      explanation: 'Hooks should always be called at the top level of the component, unconditionally.'
    }
  },
  {
    id: 'ex6',
    topic: 'useEffect',
    tr: {
      question: 'useEffect bağımlılık dizisi [] (boş) ise ne zaman çalışır?',
      options: ['Her render\'da', 'Sadece ilk yüklemede', 'Bileşen silindiğinde', 'Hiç çalışmaz'],
      correctAnswer: 1,
      explanation: 'Boş bağımlılık dizisi, etkinin sadece bileşen mount edildiğinde çalışmasını sağlar.'
    },
    en: {
      question: 'When does useEffect run if the dependency array is [] (empty)?',
      options: ['On every render', 'Only on the first mount', 'When component is deleted', 'Never'],
      correctAnswer: 1,
      explanation: 'An empty dependency array ensures the effect only runs when the component mounts.'
    }
  },
  {
    id: 'ex7',
    topic: 'Keys',
    tr: {
      question: 'Listelerde "key" neden gereklidir?',
      options: ['Görsel stil için', 'React\'in elemanları takip edebilmesi için', 'CSS için', 'Daha hızlı render için'],
      correctAnswer: 1,
      explanation: 'Keys, React\'in hangi listenin elemanının değiştiğini, eklendiğini veya silindiğini anlamasına yardımcı olur.'
    },
    en: {
      question: 'Why is "key" necessary in lists?',
      options: ['For visual style', 'For React to track elements', 'For CSS', 'For faster rendering'],
      correctAnswer: 1,
      explanation: 'Keys help React identify which items have changed, are added, or are removed.'
    }
  },
  {
    id: 'ex8',
    topic: 'Virtual DOM',
    tr: {
      question: 'Virtual DOM\'un ana avantajı nedir?',
      options: ['Daha az RAM kullanımı', 'Gerçek DOM güncellemelerini optimize etmek', 'İnternet hızını artırmak', 'Daha iyi SEO'],
      correctAnswer: 1,
      explanation: 'Virtual DOM, gerçek DOM\'a yapılacak ağır işlemlerden kaçınarak sadece gereken yerleri günceller.'
    },
    en: {
      question: 'What is the main advantage of Virtual DOM?',
      options: ['Less RAM usage', 'Optimizing real DOM updates', 'Increasing internet speed', 'Better SEO'],
      correctAnswer: 1,
      explanation: 'Virtual DOM avoids heavy real DOM operations by updating only the necessary parts.'
    }
  },
  {
    id: 'ex9',
    topic: 'Events',
    tr: {
      question: 'React olay yöneticileri (events) nasıl isimlendirilir?',
      options: ['lowercase', 'camelCase', 'PascalCase', 'snake_case'],
      correctAnswer: 1,
      explanation: 'React\'te olaylar camelCase ile isimlendirilir (örneğin: onClick).'
    },
    en: {
      question: 'How are React event handlers named?',
      options: ['lowercase', 'camelCase', 'PascalCase', 'snake_case'],
      correctAnswer: 1,
      explanation: 'In React, events are named using camelCase (e.g., onClick).'
    }
  },
  {
    id: 'ex10',
    topic: 'Fragments',
    tr: {
      question: 'Fragment (<>...</>) ne işe yarar?',
      options: ['Stil vermek için', 'Gereksiz DOM düğümü oluşturmadan eleman gruplamak için', 'Hata yakalamak için', 'API çağırmak için'],
      correctAnswer: 1,
      explanation: 'Fragments, ekstra bir <div> eklemeden birden fazla elemanı döndürmemizi sağlar.'
    },
    en: {
      question: 'What is the purpose of a Fragment (<>...</>)?',
      options: ['For styling', 'To group elements without adding extra DOM nodes', 'For error catching', 'For API calling'],
      correctAnswer: 1,
      explanation: 'Fragments allow us to return multiple elements without adding an unnecessary <div>.'
    }
  }
];
