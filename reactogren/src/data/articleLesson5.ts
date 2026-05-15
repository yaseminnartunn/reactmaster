import type { ArticleSection } from '../types';

export const articleLesson5TR: ArticleSection[] = [
  { type: 'h2', text: 'useEffect: Yan Etkilerin Yönetimi' },
  { type: 'p', text: 'React bileşenleri genellikle ekrana bir şeyler basmak için tasarlanmıştır. Ancak bazen ekran dışı işlemler yapmamız gerekir: Veri çekmek (API), bir zamanlayıcı başlatmak veya DOM\'a manuel müdahale etmek gibi. İşte bu tür "yan etkileri" (side effects) yönetmek için useEffect hook\'unu kullanırız.' },
  { type: 'p', text: 'useEffect, bileşen render edildikten sonra çalışır. Bu sayede kullanıcı arayüzü engellenmeden arka plan işlemleri tamamlanabilir.' },
  { type: 'h2', text: 'Bağımlılık Dizisi (Dependency Array)' },
  { type: 'p', text: 'useEffect\'in en önemli parçası ikinci parametre olan dizidir. Bu dizi, etkinin ne zaman tekrar çalışacağını belirler.' },
  {
    type: 'list',
    items: [
      'Dizi yoksa: Her render işleminden sonra çalışır.',
      'Boş dizi []: Sadece bileşen ilk kez yüklendiğinde (mount) bir kez çalışır.',
      '[değişken]: Sadece o değişken her değiştiğinde çalışır.'
    ]
  },
  {
    type: 'faq',
    items: [
      { q: 'Clean-up (Temizlik) fonksiyonu nedir?', a: 'useEffect içinden bir fonksiyon dönerseniz (return), bu fonksiyon bileşen kaldırılmadan hemen önce çalışır. Abonelikleri iptal etmek veya zamanlayıcıları durdurmak için mükemmeldir.' },
      { q: 'Neden sonsuz döngüye giriyorum?', a: 'Eğer useEffect içinde bir state güncellerseniz ve o state bağımlılık dizisindeyse, her güncelleme yeni bir render tetikler ve döngü oluşur. Bağımlılıkları dikkatli seçmelisiniz.' }
    ]
  },
  {
    type: 'realLife',
    emoji: '🔌',
    concept: 'useEffect Hook',
    analogy: 'useEffect\'i bir evin akıllı ışık sistemine benzetebilirsin. "Hava karardığında ışıkları aç" komutu bir yan etki kuralıdır. Sen evin içinde normal hayatına devam edersin (render), ama sistem dış dünyadaki hava durumunu (bağımlılık) izler ve ona göre aksiyon alır.'
  },
  {
    type: 'tryIt',
    title: 'Yaşam Döngüsü Simülasyonu',
    subtitle: 'Bileşen yüklendiğinde ve veri değiştiğinde ne olur?',
    initialDocument: `<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: sans-serif; display: flex; justify-content: center; align-items: center; min-height: 200px; background: #f5f3ff; }
    .effect-card { background: white; padding: 30px; border-radius: 20px; box-shadow: 0 10px 25px rgba(0,0,0,0.05); text-align: center; border: 2px solid #8b5cf6; min-width: 300px; }
    .clock { font-size: 2.5rem; font-weight: 800; color: #7c3aed; font-family: monospace; }
    .log { margin-top: 15px; font-size: 0.8rem; color: #6d28d9; background: #ede9fe; padding: 10px; border-radius: 8px; text-align: left; max-height: 80px; overflow-y: auto; }
  </style>
</head>
<body>
  <div class="effect-card">
    <div class="clock" id="time">00:00:00</div>
    <div class="log" id="log">Bileşen yüklendi (Mount)...</div>
  </div>
  <script>
    setInterval(() => {
      const now = new Date().toLocaleTimeString();
      document.getElementById('time').textContent = now;
      const l = document.getElementById('log');
      l.innerHTML += '<br>Yan etki çalıştı: Zaman güncellendi.';
      l.scrollTop = l.scrollHeight;
    }, 1000);
  </script>
</body>
</html>`
  }
];

export const articleLesson5EN: ArticleSection[] = [
  { type: 'h2', text: 'useEffect: Managing Side Effects' },
  { type: 'p', text: 'React components are usually designed to put things on the screen. But sometimes we need to do operations outside the screen: fetching data (API), starting a timer, or manually manipulating the DOM. We use the useEffect hook to manage these "side effects".' },
  { type: 'p', text: 'useEffect runs after the component renders. This allows background operations to complete without blocking the user interface.' },
  { type: 'h2', text: 'The Dependency Array' },
  { type: 'p', text: 'The most important part of useEffect is the second parameter, the array. This array determines when the effect will run again.' },
  {
    type: 'list',
    items: [
      'No array: Runs after every render.',
      'Empty array []: Runs only once when the component mounts.',
      '[variable]: Runs only every time that variable changes.'
    ]
  },
  {
    type: 'faq',
    items: [
      { q: 'What is a cleanup function?', a: 'If you return a function from inside useEffect, this function runs just before the component unmounts. It is perfect for canceling subscriptions or stopping timers.' }
    ]
  },
  {
    type: 'realLife',
    emoji: '🔌',
    concept: 'useEffect Hook',
    analogy: 'You can compare useEffect to a smart light system in a house. The command "Turn on the lights when it gets dark" is a side effect. Living in the house (rendering) is the main function, but the state of the outdoor lights (API/Side effect) depends on the weather (dependency). You check the lights every time the weather changes.'
  },
  {
    type: 'tryIt',
    title: 'Life-cycle Simulation',
    subtitle: 'What happens when a component mounts or data changes?',
    initialDocument: `<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: sans-serif; display: flex; justify-content: center; align-items: center; min-height: 200px; background: #f5f3ff; }
    .effect-card { background: white; padding: 30px; border-radius: 20px; box-shadow: 0 10px 25px rgba(0,0,0,0.05); text-align: center; border: 2px solid #8b5cf6; min-width: 300px; }
    .clock { font-size: 2.5rem; font-weight: 800; color: #7c3aed; font-family: monospace; }
    .log { margin-top: 15px; font-size: 0.8rem; color: #6d28d9; background: #ede9fe; padding: 10px; border-radius: 8px; text-align: left; max-height: 80px; overflow-y: auto; }
  </style>
</head>
<body>
  <div class="effect-card">
    <div class="clock" id="time">00:00:00</div>
    <div class="log" id="log">Component mounted...</div>
  </div>
  <script>
    setInterval(() => {
      const now = new Date().toLocaleTimeString();
      document.getElementById('time').textContent = now;
      const l = document.getElementById('log');
      l.innerHTML += '<br>Effect triggered: Time updated.';
      l.scrollTop = l.scrollHeight;
    }, 1000);
  </script>
</body>
</html>`
  }
];
