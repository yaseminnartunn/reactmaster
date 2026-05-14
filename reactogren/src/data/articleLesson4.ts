import type { ArticleSection } from '../types';

export const articleLesson4TR: ArticleSection[] = [
  { type: 'h2', text: 'State ve useState' },
  { type: 'p', text: 'State, bileşenin hafızasıdır. Zamanla değişen verileri burada tutarız.' },
  {
    type: 'faq',
    items: [
      { q: 'State değişince ne olur?', a: 'Bileşen otomatik olarak yeniden render edilir (ekran güncellenir).' }
    ]
  },
  {
    type: 'realLife',
    emoji: '🔦',
    concept: 'State (Durum) Yönetimi',
    analogy: 'State\'i bir el fenerinin açma/kapama düğmesi gibi düşünebilirsin. Fenerin o anki "durumu" (state) ya "açık" ya da "kapalı"dır. Düğmeye bastığında durumu değiştirirsin ve fenerin ışığı (arayüz) anında bu değişikliğe tepki verir.'
  }
];

export const articleLesson4EN: ArticleSection[] = [
  { type: 'h2', text: 'State and useState' },
  { type: 'p', text: 'State is the component\'s memory. It holds data that changes over time.' },
  {
    type: 'realLife',
    emoji: '🔦',
    concept: 'State Management',
    analogy: 'Think of State like a flashlight switch. The flashlight\'s "state" is either "on" or "off". When you press the button, you change the state, and the light (UI) immediately reacts to that change.'
  }
];
