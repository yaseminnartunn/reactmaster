import type { ArticleSection } from '../types';

export const articleLesson2TR: ArticleSection[] = [
  { type: 'h2', text: 'JSX Nedir?' },
  { type: 'p', text: 'JSX, JavaScript XML anlamına gelir. JavaScript dosyalarınızda HTML benzeri kodlar yazmanıza olanak tanır.' },
  {
    type: 'faq',
    items: [
      { q: 'Tarayıcı JSX\'i anlar mı?', a: 'Hayır, tarayıcılar JSX\'i doğrudan anlayamaz. Babel gibi araçlar JSX\'i normal JavaScript (React.createElement) koduna dönüştürür.' },
      { q: 'JSX kullanmak zorunlu mu?', a: 'Hayır, ama kodun okunabilirliğini ve yazım hızını inanılmaz artırır.' }
    ]
  },
  {
    type: 'realLife',
    emoji: '📝',
    concept: 'JSX Yapısı',
    analogy: 'JSX\'i bir defterdeki çizimli notlara benzetebilirsin. Sadece düz yazı (JavaScript) yazmak yerine, önemli yerlere resimler (HTML) çiziyorsun. Defterin kendisi yine kağıt (JS) ama üzerindeki çizimler sayesinde neyin nerede olduğunu çok daha hızlı anlıyorsun!'
  }
];

export const articleLesson2EN: ArticleSection[] = [
  { type: 'h2', text: 'What is JSX?' },
  { type: 'p', text: 'JSX stands for JavaScript XML. It allows you to write HTML-like code inside your JavaScript files.' },
  {
    type: 'faq',
    items: [
      { q: 'Does the browser understand JSX?', a: 'No, browsers cannot read JSX directly. Tools like Babel transform it into regular JavaScript calls.' }
    ]
  },
  {
    type: 'realLife',
    emoji: '📝',
    concept: 'JSX Structure',
    analogy: 'Think of JSX like a notebook with sketches. Instead of just writing plain text (JS), you draw pictures (HTML) in the margins. The notebook is still paper, but the sketches help you see the layout immediately!'
  }
];
