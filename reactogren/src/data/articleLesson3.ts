import type { ArticleSection } from '../types';

export const articleLesson3TR: ArticleSection[] = [
  { type: 'h2', text: 'Props Nedir?' },
  { type: 'p', text: 'Props, bir bileşene dışarıdan gönderilen verilerdir.' },
  {
    type: 'faq',
    items: [
      { q: 'Props değiştirilebilir mi?', a: 'Hayır, props salt okunurdur. Bir bileşen kendisine gelen props\'u güncelleyemez.' }
    ]
  },
  {
    type: 'realLife',
    emoji: '☕',
    concept: 'Props Aktarımı',
    analogy: 'Bir kahve dükkanındaki boş bardağı bir bileşen olarak düşün. "Props" ise senin siparişindir: "Sütlü, şekersiz, orta boy". Bardak aynı bardaktır (bileşen), ama içine giren özellikler (props) onu kişiselleştirir. Kahveyi içen kişi (bileşen) siparişi değiştiremez, sadece ona sunulanı kullanır!'
  }
];

export const articleLesson3EN: ArticleSection[] = [
  { type: 'h2', text: 'What are Props?' },
  { type: 'p', text: 'Props are data passed into a component from the outside.' },
  {
    type: 'realLife',
    emoji: '☕',
    concept: 'Props Passing',
    analogy: 'Think of a coffee cup as a component. The "props" are your order details: "With milk, no sugar, medium size". The cup remains the same, but the properties (props) customize it. The person receiving the cup can\'t change the order; they just use what was given!'
  }
];
