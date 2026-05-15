import type { ArticleSection } from '../types';

export const projectColorLabTR: ArticleSection[] = [
  { type: 'h2', text: 'Proje 2: İnteraktif Renk Laboratuvarı' },
  { type: 'p', text: 'Bu projede, React\'in "State" (Durum) yönetimini ve kullanıcı etkileşimlerini (Events) öğreneceğiz. Bir buton yardımıyla sayfanın arka plan rengini değiştiren ve bir sayaç tutan bir uygulama yapacağız.' },
  { 
    type: 'callout', 
    variant: 'tip', 
    title: 'Neler Öğreneceğiz?', 
    text: 'useState Hook\'u, onClick eventleri ve dinamik inline styling.' 
  },
  { type: 'h3', text: 'Adım 1: State Tanımlama' },
  { type: 'p', text: 'Uygulamamızda iki adet state olacak: Biri seçili renk, diğeri ise kaç kez değişim yapıldığını tutan sayaç.' },
  {
    type: 'codeBlock',
    title: 'ColorLab.tsx',
    lang: 'tsx',
    code: `import { useState } from 'react';

const ColorLab = () => {
  const [bgColor, setBgColor] = useState('#ffffff');
  const [count, setCount] = useState(0);

  const colors = ['#4f46e5', '#ef4444', '#10b981', '#f59e0b', '#0ea5e9'];

  const changeColor = (newColor: string) => {
    setBgColor(newColor);
    setCount(count + 1);
  };

  return (
    <div style={{ backgroundColor: bgColor, minHeight: '300px', padding: '20px', borderRadius: '15px' }}>
      <h2>Renk Laboratuvarı</h2>
      <p>Toplam Değişim: {count}</p>
      
      <div className="button-group">
        {colors.map(color => (
          <button 
            key={color} 
            onClick={() => changeColor(color)}
            style={{ backgroundColor: color }}
          >
            {color}
          </button>
        ))}
      </div>
    </div>
  );
};`
  },
  {
    type: 'tryIt',
    title: 'Renklerle Oyna',
    subtitle: 'State değişimlerini anında gör!',
    initialDocument: `<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: sans-serif; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100vh; margin: 0; transition: background 0.5s; }
    .container { background: rgba(255,255,255,0.9); padding: 30px; border-radius: 20px; box-shadow: 0 10px 30px rgba(0,0,0,0.1); text-align: center; }
    .btn-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-top: 20px; }
    button { padding: 15px; border: none; border-radius: 10px; color: white; cursor: pointer; font-weight: bold; transition: transform 0.2s; }
    button:hover { transform: scale(1.1); }
    .counter { font-size: 24px; font-weight: 800; color: #1e293b; margin: 10px 0; }
  </style>
</head>
<body id="bg">
  <div class="container">
    <h1>Color Lab 🧪</h1>
    <div class="counter">Tıklama: <span id="count">0</span></div>
    <div class="btn-grid">
      <button style="background: #4f46e5" onclick="change('#4f46e5')">Indigo</button>
      <button style="background: #ef4444" onclick="change('#ef4444')">Red</button>
      <button style="background: #10b981" onclick="change('#10b981')">Emerald</button>
      <button style="background: #f59e0b" onclick="change('#f59e0b')">Amber</button>
      <button style="background: #0ea5e9" onclick="change('#0ea5e9')">Sky</button>
      <button style="background: #ec4899" onclick="change('#ec4899')">Pink</button>
    </div>
  </div>

  <script>
    let c = 0;
    function change(color) {
      document.body.style.background = color;
      c++;
      document.getElementById('count').innerText = c;
    }
  </script>
</body>
</html>`
  },
  {
    type: 'faq',
    items: [
      { q: 'setCount(count + 1) ne yapar?', a: 'Bu fonksiyon React\'e sayacın değerinin değiştiğini söyler. React da bunun üzerine sadece sayacın yazdığı yeri tekrar render eder.' },
      { q: 'Dinamik stil nasıl verilir?', a: 'style={{ backgroundColor: bgColor }} sözdizimiyle JavaScript değişkenlerini doğrudan CSS olarak atayabiliriz.' }
    ]
  }
];

export const projectColorLabEN: ArticleSection[] = [
  { type: 'h2', text: 'Project 2: Interactive Color Lab' },
  { type: 'p', text: 'In this project, we will learn about React State management and user interactions (Events). We will build an app that changes the background color and tracks the count of changes.' }
];
