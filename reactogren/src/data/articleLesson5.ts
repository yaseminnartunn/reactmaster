import type { ArticleSection } from '../types';

export const articleLesson5TR: ArticleSection[] = [
  { type: 'h2', text: 'useEffect Hook' },
  { type: 'p', text: 'Yan etkileri (side effects) yönetmek için kullanılır.' },
  {
    type: 'faq',
    items: [
      { q: 'Bağımlılık dizisi [] boşsa ne olur?', a: 'Etki sadece bileşen ilk kez yüklendiğinde (mount) bir defa çalışır.' }
    ]
  },
  {
    type: 'realLife',
    emoji: '🤖',
    concept: 'useEffect (Yan Etkiler)',
    analogy: 'useEffect\'i akıllı bir ev asistanına benzetebilirsin. Ona şu emri veriyorsun: "Kapı her açıldığında (bağımlılık) ışıkları yak (yan etki)". Asistan sürekli kapıyı gözler ve sadece kapı açıldığında görevini yapar. Eğer kapıyı takip etmesini söylemezsen, sadece sen eve ilk geldiğinde ışıkları yakar ve bir daha dokunmaz!'
  }
];

export const articleLesson5EN: ArticleSection[] = [
  { type: 'h2', text: 'useEffect Hook' },
  { type: 'p', text: 'Used to manage side effects.' },
  {
    type: 'realLife',
    emoji: '🤖',
    concept: 'useEffect (Side Effects)',
    analogy: 'Think of useEffect as a smart home assistant. You give it a command: "Every time the door opens (dependency), turn on the lights (side effect)". The assistant watches the door and only acts when the condition is met.'
  }
];
