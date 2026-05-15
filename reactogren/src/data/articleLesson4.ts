import type { ArticleSection } from '../types';

export const articleLesson4TR: ArticleSection[] = [
  { type: 'h2', text: 'State Nedir? Bileşenlerin Hafızası' },
  { type: 'p', text: 'Props\'lar dışarıdan gelen verilerken, State bir bileşenin kendi iç dünyasında tuttuğu ve zamanla değişebilen verilerdir. Örneğin bir butona kaç kere tıklandığı, bir formdaki yazı veya bir menünün açık olup olmadığı "state" olarak tutulur.' },
  { type: 'p', text: 'React\'te state değiştiğinde, React o bileşeni otomatik olarak yeniden render eder. Bu, React\'in en güçlü yanıdır: Siz sadece veriyi güncellersiniz, ekran kendiliğinden güncellenir.' },
  { type: 'h2', text: 'useState Hook\'u' },
  { type: 'p', text: 'Fonksiyonel bileşenlerde state kullanmak için useState hook\'unu kullanırız. Bu fonksiyon bize iki şey döner: Mevcut değer ve bu değeri güncellemek için kullanılan bir fonksiyon.' },
  { 
    type: 'callout', 
    variant: 'info', 
    title: 'useState Kullanımı', 
    text: 'const [sayac, setSayac] = useState(0); şeklinde tanımlanır. Burada 0 başlangıç değeridir.' 
  },
  {
    type: 'faq',
    items: [
      { q: 'State neden doğrudan değiştirilmez?', a: 'Çünkü React, state\'in değiştiğini anlamak için set fonksiyonunun (setSayac gibi) çağrılmasını bekler. Eğer doğrudan sayac = 5 derseniz, React bunu fark edemez ve ekranı güncellemez.' },
      { q: 'Birden fazla useState kullanabilir miyim?', a: 'Evet! Bir bileşen içinde dilediğiniz kadar farklı state tanımlayabilirsiniz. İsimler, sayılar, diziler veya nesneler state olabilir.' }
    ]
  },
  {
    type: 'realLife',
    emoji: '🧠',
    concept: 'State (Durum)',
    analogy: 'State\'i bir insanın anlık ruh haline benzetebilirsin. Sen (Bileşen) aynı kişisin, ama bir olay olduğunda (Event) üzgünden mutluya (State değişimi) geçebilirsin. Bu durum değiştiğinde dışarıdan bakıldığında yüz ifaden de değişir (UI Render).'
  },
  {
    type: 'tryIt',
    title: 'Anlık Durum Laboratuvarı',
    subtitle: 'State değişiminin UI\'yı nasıl güncellediğini gör.',
    initialDocument: `<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: sans-serif; display: flex; justify-content: center; align-items: center; min-height: 200px; background: #fff7ed; }
    .state-card { background: white; padding: 30px; border-radius: 20px; box-shadow: 0 10px 25px rgba(0,0,0,0.05); text-align: center; border: 2px solid #f97316; }
    .emoji { font-size: 4rem; margin-bottom: 10px; }
    .counter { font-size: 2rem; font-weight: 800; color: #ea580c; }
    button { background: #f97316; color: white; border: none; padding: 12px 24px; border-radius: 12px; cursor: pointer; font-weight: 700; margin-top: 20px; }
  </style>
</head>
<body>
  <div class="state-card">
    <div class="emoji" id="face">😐</div>
    <div class="counter" id="num">0</div>
    <button onclick="
      let n = parseInt(document.getElementById('num').textContent) + 1;
      document.getElementById('num').textContent = n;
      if(n > 5) document.getElementById('face').textContent = '🤩';
      else if(n > 0) document.getElementById('face').textContent = '🙂';
    ">
      Tıkla & State Değiştir
    </button>
  </div>
</body>
</html>`
  }
];

export const articleLesson4EN: ArticleSection[] = [
  { type: 'h2', text: 'What is State? The Memory of Components' },
  { type: 'p', text: 'While props are data coming from the outside, State is data that a component holds within its own internal world and can change over time. For example, how many times a button has been clicked, the text in a form, or whether a menu is open is stored as "state".' },
  { type: 'p', text: 'When state changes in React, React automatically re-renders that component. This is React\'s greatest strength: You simply update the data, and the screen updates itself.' },
  { type: 'h2', text: 'The useState Hook' },
  { type: 'p', text: 'We use the useState hook to use state in functional components. This function returns two things: the current value and a function used to update that value.' },
  { 
    type: 'callout', 
    variant: 'info', 
    title: 'Using useState', 
    text: 'It is defined as: const [count, setCount] = useState(0); where 0 is the initial value.' 
  },
  {
    type: 'faq',
    items: [
      { q: 'Why can\'t I change state directly?', a: 'Because React waits for the setter function (like setCount) to be called to realize that the state has changed. If you say count = 5 directly, React won\'t notice and won\'t update the screen.' }
    ]
  },
  {
    type: 'realLife',
    emoji: '🧠',
    concept: 'State',
    analogy: 'Think of a component as a person. Props are the clothes the person wears (given from outside). State is the person\'s current mood (happy, sad, energetic). When the mood changes, the person\'s facial expression and movements (UI) also change. The person updates their mood through an internal process, not from an outside command.'
  }
];
