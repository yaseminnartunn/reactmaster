import type { ArticleSection } from '../types';

export const articleLesson2TR: ArticleSection[] = [
  { type: 'h2', text: 'JSX Nedir ve Neden Kullanılır?' },
  { type: 'p', text: 'JSX (JavaScript XML), JavaScript sözdiziminin bir uzantısıdır. React dünyasında kullanıcı arayüzünün nasıl görünmesi gerektiğini tarif etmek için kullanılır. İlk bakışta HTML\'e çok benzese de, aslında arka planda tam teşekküllü JavaScript nesnelerine dönüşür.' },
  { type: 'p', text: 'JSX kullanmak zorunlu değildir; fakat React ile geliştirme yaparken kodun görsel yapısını anlamayı çok kolaylaştırır. "Görsel yapıyı kodun içinde görmek", bileşenlerin hiyerarşisini ve veri akışını takip etmeyi hızlandırır.' },
  { 
    type: 'callout', 
    variant: 'tip', 
    title: 'Önemli Bir Kural', 
    text: 'JSX\'te her zaman tek bir üst (parent) element bulunmalıdır. Eğer birden fazla element dönecekseniz, bunları bir <div> veya Boş Fragment (<> ... </>) içine almanız gerekir.' 
  },
  { type: 'h2', text: 'JSX\'in Temel Kuralları' },
  {
    type: 'list',
    items: [
      'Değişkenleri ve ifadeleri süslü parantez { } içinde kullanırız.',
      'HTML öznitelikleri (attributes) camelCase ile yazılır (örneğin class yerine className, onclick yerine onClick).',
      'Tüm etiketler kapatılmalıdır (örneğin <img /> veya <br />).',
      'JavaScript ifadelerini doğrudan etiketlerin içine gömebiliriz.'
    ]
  },
  {
    type: 'faq',
    items: [
      { q: 'Tarayıcı JSX\'i anlar mı?', a: 'Hayır, tarayıcılar JSX\'i doğrudan anlayamaz. Build aşamasında Babel veya esbuild gibi araçlar JSX\'i normal JavaScript (React.createElement) koduna dönüştürür. Bu yüzden biz rahatça yazarız, tarayıcı ise standart JS okur.' },
      { q: 'JSX içinde JavaScript yazabilir miyim?', a: 'Kesinlikle! Süslü parantezler { } birer "JavaScript kapısı" gibidir. İçine istediğiniz herhangi bir JS ifadesini (değişken, fonksiyon çağrısı, matematiksel işlem) yazabilirsiniz.' },
      { q: 'Neden "class" yerine "className" kullanıyoruz?', a: 'Çünkü JavaScript\'te "class" anahtar kelimesi sınıfları tanımlamak için ayrılmıştır. Çakışmayı önlemek için React ekibi CSS sınıfları için className ismini seçmiştir.' }
    ]
  },
  {
    type: 'realLife',
    emoji: '📝',
    concept: 'JSX Yapısı',
    analogy: 'JSX\'i bir defterdeki çizimli notlara benzetebilirsin. Sadece düz yazı (JavaScript) yazmak yerine, önemli yerlere resimler (HTML) çiziyorsun. Defterin kendisi yine kağıt (JS) ama üzerindeki çizimler sayesinde neyin nerede olduğunu çok daha hızlı anlıyorsun! Eğer sadece düz yazı yazsaydın (createElement kullanmak gibi), sayfanın nasıl görüneceğini hayal etmek çok daha zor olurdu.'
  },
  {
    type: 'tryIt',
    title: 'JSX Dinamiğini Keşfet',
    subtitle: 'Süslü parantezlerin { } gücünü gör!',
    initialDocument: `<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: sans-serif; display: flex; justify-content: center; align-items: center; min-height: 200px; background: #fdf2f8; }
    .jsx-box { background: white; padding: 30px; border-radius: 16px; border: 2px solid #db2777; box-shadow: 0 10px 15px rgba(0,0,0,0.05); text-align: center; }
    .result { font-size: 2rem; font-weight: 800; color: #db2777; margin: 10px 0; }
    .label { font-size: 0.9rem; color: #9d174d; text-transform: uppercase; letter-spacing: 1px; }
  </style>
</head>
<body>
  <div class="jsx-box">
    <div class="label">JSX Hesaplama Örneği</div>
    <div class="result" id="out">10 + 20 = {10 + 20}</div>
    <p>React'te bu değer { } içinde otomatik hesaplanır!</p>
    <button onclick="document.getElementById('out').textContent='Sonuç: ' + (Math.random()*100).toFixed(0)" style="background: #db2777; color: white; border: none; padding: 10px 20px; border-radius: 8px; cursor: pointer;">
      Rastgele Sayı Üret
    </button>
  </div>
</body>
</html>`
  }
];

export const articleLesson2EN: ArticleSection[] = [
  { type: 'h2', text: 'What is JSX and Why Use It?' },
  { type: 'p', text: 'JSX (JavaScript XML) is a syntax extension for JavaScript. In React, it is used to describe what the user interface should look like. Although it looks like HTML at first glance, it actually transforms into full-fledged JavaScript objects behind the scenes.' },
  { type: 'p', text: 'Using JSX is not mandatory, but it makes understanding the visual structure of the code much easier when developing with React. "Seeing the visual structure inside the code" speeds up tracking component hierarchy and data flow.' },
  { 
    type: 'callout', 
    variant: 'tip', 
    title: 'A Critical Rule', 
    text: 'JSX must always have a single parent element. If you are going to return multiple elements, you must wrap them in a <div> or an Empty Fragment (<> ... </>).' 
  },
  { type: 'h2', text: 'Basic Rules of JSX' },
  {
    type: 'list',
    items: [
      'We use curly braces { } to use variables and expressions.',
      'HTML attributes are written in camelCase (e.g., className instead of class, onClick instead of onclick).',
      'All tags must be closed (e.g., <img /> or <br />).',
      'You can embed JavaScript expressions directly into the tags.'
    ]
  },
  {
    type: 'faq',
    items: [
      { q: 'Does the browser understand JSX?', a: 'No, browsers cannot read JSX directly. During the build phase, tools like Babel or esbuild transform JSX into regular JavaScript (React.createElement). This allows us to write comfortably while the browser reads standard JS.' },
      { q: 'Can I write JavaScript inside JSX?', a: 'Absolutely! Curly braces { } are like "JavaScript portals." You can write any JS expression (variable, function call, math) inside them.' },
      { q: 'Why do we use "className" instead of "class"?', a: 'Because the "class" keyword is reserved for defining classes in JavaScript. To avoid conflict, the React team chose className for CSS classes.' }
    ]
  },
  {
    type: 'realLife',
    emoji: '📝',
    concept: 'JSX Structure',
    analogy: 'Think of JSX like a notebook with sketches. Instead of just writing plain text (JS), you draw pictures (HTML) in the margins. The notebook is still paper, but the sketches help you see the layout immediately! If you only wrote plain text (like using createElement), it would be much harder to imagine how the page would look.'
  }
];

