import type { ArticleSection, Language, LessonContent } from '../types';

const DEFAULT_PLAYGROUND: Record<Language, string> = {
  tr: `<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; padding: 20px; background: #eff6ff; }
    h1 { color: #1d4ed8; }
    .card { background: white; border-radius: 8px; padding: 16px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); max-width: 320px; }
    button { background: #2563eb; color: white; border: none; padding: 8px 16px; border-radius: 6px; cursor: pointer; }
    button:hover { background: #1d4ed8; }
    #msg { margin-top: 10px; color: #16a34a; font-weight: bold; }
  </style>
</head>
<body>
  <div class="card">
    <h1>Merhaba Dünya!</h1>
    <p>React bileşeni gibi düşün: tekrar kullanılabilir bir kart.</p>
    <button onclick="document.getElementById('msg').textContent='React öğreniyorum! 🚀'">
      Beni Tıkla
    </button>
    <div id="msg"></div>
  </div>
</body>
</html>`,
  en: `<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; padding: 20px; background: #eff6ff; }
    h1 { color: #1d4ed8; }
    .card { background: white; border-radius: 8px; padding: 16px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); max-width: 320px; }
    button { background: #2563eb; color: white; border: none; padding: 8px 16px; border-radius: 6px; cursor: pointer; }
    button:hover { background: #1d4ed8; }
    #msg { margin-top: 10px; color: #16a34a; font-weight: bold; }
  </style>
</head>
<body>
  <div class="card">
    <h1>Hello World!</h1>
    <p>Think of this like a React component: a reusable card.</p>
    <button onclick="document.getElementById('msg').textContent='I am learning React! 🚀'">
      Click me
    </button>
    <div id="msg"></div>
  </div>
</body>
</html>`,
};

const labels: Record<
  Language,
  { topic: string; example: string; tryTitle: string; trySubtitle: string }
> = {
  tr: {
    topic: 'Konu anlatımı',
    example: 'Kod örneği',
    tryTitle: 'Canlı Örnek',
    trySubtitle: 'HTML / CSS / JS — tarayıcıda anında önizleme',
  },
  en: {
    topic: 'Topic overview',
    example: 'Code example',
    tryTitle: 'Try it Yourself',
    trySubtitle: 'HTML / CSS / JS — instant preview in the browser',
  },
};

export function lessonBodySections(lc: LessonContent, lang: Language): ArticleSection[] {
  if (lc.article && lc.article.length > 0) return lc.article;
  const L = labels[lang];
  return [
    { type: 'h2', id: 'overview', text: L.topic },
    { type: 'p', text: lc.description },
    { type: 'p', text: lc.content },
    { type: 'h2', id: 'example', text: L.example },
    {
      type: 'codeBlock',
      title: 'TSX',
      lang: 'tsx',
      code: lc.codeExample,
    },
    {
      type: 'tryIt',
      title: L.tryTitle,
      subtitle: L.trySubtitle,
      initialDocument: DEFAULT_PLAYGROUND[lang],
    },
  ];
}
