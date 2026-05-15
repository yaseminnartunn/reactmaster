import type { ArticleSection } from '../types';

export const articleLesson3TR: ArticleSection[] = [
  { type: 'h2', text: 'Bileşenler (Components) Nedir?' },
  { type: 'p', text: 'Bileşenler, React\'in kalbidir. Bir web sayfasını devasa bir bütün olarak değil, küçük ve bağımsız parçaların birleşimi olarak görmemizi sağlarlar. Her bileşen kendi HTML (JSX), CSS ve mantıksal kodunu (JavaScript) barındıran minik birer fabrika gibidir.' },
  { type: 'p', text: 'Fonksiyonel bileşenler (Functional Components), bugün React dünyasında standarttır. Sadece bir JavaScript fonksiyonu yazarsınız ve bu fonksiyon ekranda ne görünmesi gerektiğini (JSX) döndürür.' },
  { type: 'h2', text: 'Props: Bileşenlerin Parametreleri' },
  { type: 'p', text: 'Props (Properties), bir bileşene dışarıdan veri aktarmak için kullanılır. Tıpkı bir fonksiyona parametre geçmek gibi, bir bileşene de isim, yaş, resim URL\'si gibi veriler geçebilirsiniz. Props\'lar salt-okunurdur (read-only); yani bir çocuk bileşen kendisine gelen props değerini doğrudan değiştiremez. Veri akışı her zaman yukarıdan aşağıya (parent to child) doğrudur.' },
  {
    type: 'recap',
    title: 'Özetle Props',
    cards: [
      { emoji: '📥', title: 'Veri Girişi', text: 'Bileşene dışarıdan veri gönderir.' },
      { emoji: '🔒', title: 'Salt Okunur', text: 'Bileşen içinde değiştirilemez.' },
      { emoji: '🧱', title: 'Yeniden Kullanım', text: 'Aynı bileşeni farklı propslarla defalarca kullanabiliriz.' }
    ]
  },
  {
    type: 'faq',
    items: [
      { q: 'Props ve State arasındaki fark nedir?', a: 'Props bir bileşene dışarıdan gelen (fonksiyon parametresi gibi) verilerdir. State ise bileşenin kendi içinde tuttuğu, zamanla değişebilen hafızasıdır.' },
      { q: 'Çocuk bileşen props\'u değiştirebilir mi?', a: 'Hayır. Props her zaman yukarıdan gelir ve değiştirilemez. Eğer bir değişikliğe ihtiyaç varsa, parent bileşenden bir fonksiyon gönderilir ve o fonksiyon çağrılarak parent state\'i güncellenir.' }
    ]
  },
  {
    type: 'realLife',
    emoji: '🧱',
    concept: 'Bileşen Mimarisi',
    analogy: 'Bileşenleri bir mutfaktaki modüler dolaplar gibi düşünebilirsin. Her dolabın (bileşen) dış kasası aynıdır (tasarım), ama içine koyduğun eşyalar (props) farklıdır. Bir dolaba tabak koyarsın, diğerine bardak; ama dolabın kendisini her seferinde baştan inşa etmezsin.'
  },
  {
    type: 'tryIt',
    title: 'Bileşen Parçalama Deneyimi',
    subtitle: 'Aynı tasarımı farklı verilerle (props) kullanın.',
    initialDocument: `<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: sans-serif; display: flex; gap: 20px; padding: 30px; background: #f0fdf4; justify-content: center; }
    .card { background: white; border-radius: 12px; padding: 20px; width: 180px; box-shadow: 0 4px 6px rgba(0,0,0,0.05); border: 2px solid #22c55e; }
    .avatar { width: 60px; height: 60px; background: #bbf7d0; border-radius: 50%; margin: 0 auto 15px; display: flex; align-items: center; justify-content: center; font-size: 30px; }
    .name { font-weight: 700; text-align: center; color: #166534; }
    .role { font-size: 0.8rem; text-align: center; color: #15803d; opacity: 0.8; }
  </style>
</head>
<body>
  <div class="card">
    <div class="avatar">👨‍💻</div>
    <div class="name">Ahmet</div>
    <div class="role">Frontend Dev</div>
  </div>
  
  <div class="card">
    <div class="avatar">🎨</div>
    <div class="name">Zeynep</div>
    <div class="role">Designer</div>
  </div>
</body>
</html>`
  }
];

export const articleLesson3EN: ArticleSection[] = [
  { type: 'h2', text: 'What are Components?' },
  { type: 'p', text: 'Components are the heart of React. They allow us to see a web page not as a massive whole, but as a combination of small, independent pieces. Each component is like a tiny factory containing its own HTML (JSX), CSS, and logic (JavaScript).' },
  { type: 'p', text: 'Functional Components are the standard in the React world today. You simply write a JavaScript function that returns what should appear on the screen (JSX).' },
  { type: 'h2', text: 'Props: Component Parameters' },
  { type: 'p', text: 'Props (Properties) are used to pass data to a component from the outside. Just like passing parameters to a function, you can pass data like name, age, or image URL to a component. Props are read-only; a child component cannot modify the props it receives. Data flow is always top-down (parent to child).' },
  {
    type: 'recap',
    title: 'Props Recap',
    cards: [
      { emoji: '📥', title: 'Data Input', text: 'Sends data into the component from outside.' },
      { emoji: '🔒', title: 'Read-only', text: 'Cannot be changed inside the component.' },
      { emoji: '🧱', title: 'Reuse', text: 'Allows reusing the same component with different data.' }
    ]
  },
  {
    type: 'faq',
    items: [
      { q: 'What is the difference between Props and State?', a: 'Props are data coming from outside (like function parameters). State is the component\'s own internal memory that can change over time.' }
    ]
  },
  {
    type: 'realLife',
    emoji: '🧱',
    concept: 'Components and Props',
    analogy: 'Think of components like LEGO bricks. Props are the studs and colors on these bricks. A blue LEGO brick (component) has the "color=blue" (props) property. If you want a red one, you use the same LEGO mold but change the color. The brick itself is the same; only the property (props) has changed.'
  }
];
