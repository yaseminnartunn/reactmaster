import type { ArticleSection } from '../types';

export const projectDigitalCardTR: ArticleSection[] = [
  { type: 'h2', text: 'Proje 1: Dijital Kartvizit Uygulaması' },
  { type: 'p', text: 'Bu projede, bileşenlerin (components) ve props yapısının gücünü kullanarak tekrar kullanılabilir bir kartvizit kartı oluşturacağız. Amacımız, bir "ProfileCard" bileşeni tasarlamak ve ona farklı veriler göndererek birden fazla kişinin kartvizitini ekranda göstermek.' },
  { 
    type: 'callout', 
    variant: 'tip', 
    title: 'Neler Öğreneceğiz?', 
    text: 'Bileşen parçalama, Props ile veri aktarımı ve basit CSS styling.' 
  },
  { type: 'h3', text: 'Adım 1: Bileşen Yapısını Kurma' },
  { type: 'p', text: 'Öncelikle bir profilin sahip olması gereken verileri belirleyelim: İsim, Ünvan, Profil Resmi ve Kısa Bir Açıklama.' },
  {
    type: 'codeBlock',
    title: 'ProfileCard.tsx',
    lang: 'tsx',
    code: `interface ProfileProps {
  name: string;
  title: string;
  image: string;
  bio: string;
}

const ProfileCard = ({ name, title, image, bio }: ProfileProps) => {
  return (
    <div className="profile-card">
      <img src={image} alt={name} className="profile-img" />
      <div className="profile-info">
        <h3>{name}</h3>
        <p className="title">{title}</p>
        <p className="bio">{bio}</p>
      </div>
    </div>
  );
};`
  },
  { type: 'h3', text: 'Adım 2: Bileşeni Kullanma' },
  { type: 'p', text: 'Şimdi bu bileşeni App.tsx içinde farklı verilerle çağıralım.' },
  {
    type: 'codeBlock',
    title: 'App.tsx',
    lang: 'tsx',
    code: `const App = () => {
  return (
    <div className="app-container">
      <ProfileCard 
        name="Yasemin Artun" 
        title="React Developer" 
        image="https://via.placeholder.com/150" 
        bio="Geleceği React ile kodlayan bir geliştirici."
      />
      <ProfileCard 
        name="Ahmet Yılmaz" 
        title="UI Designer" 
        image="https://via.placeholder.com/150" 
        bio="Kullanıcı dostu arayüzler tasarlar."
      />
    </div>
  );
};`
  },
  {
    type: 'tryIt',
    title: 'Canlı Demo',
    subtitle: 'Kendi dijital kartını tasarla!',
    initialDocument: `<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: sans-serif; background: #f0f2f5; display: flex; gap: 20px; padding: 40px; justify-content: center; }
    .card { background: white; border-radius: 15px; overflow: hidden; width: 250px; box-shadow: 0 4px 15px rgba(0,0,0,0.1); transition: transform 0.3s; }
    .card:hover { transform: translateY(-5px); }
    .img-box { height: 150px; background: #4f46e5; display: flex; align-items: center; justify-content: center; color: white; font-size: 40px; }
    .content { padding: 20px; text-align: center; }
    .name { font-weight: bold; font-size: 20px; margin: 0; color: #1e293b; }
    .title { color: #4f46e5; font-size: 14px; margin: 5px 0 15px; font-weight: 600; }
    .bio { color: #64748b; font-size: 13px; line-height: 1.5; margin: 0; }
  </style>
</head>
<body>
  <div class="card">
    <div class="img-box">👤</div>
    <div class="content">
      <p class="name">Yasemin Artun</p>
      <p class="title">React Developer</p>
      <p class="bio">Geleceği modern teknolojilerle kodlayan bir vizyoner.</p>
    </div>
  </div>
  
  <div class="card">
    <div class="img-box" style="background: #0ea5e9">👩‍💻</div>
    <div class="content">
      <p class="name">Zeynep Kaya</p>
      <p class="title">Frontend Engineer</p>
      <p class="bio">Temiz kod ve performanslı uygulamalar tutkunu.</p>
    </div>
  </div>
</body>
</html>`
  },
  {
    type: 'faq',
    items: [
      { q: 'Neden tek bir bileşen kullandık?', a: 'Çünkü tasarım aynı ama veriler farklı. "Don\'t Repeat Yourself" (DRY) prensibine uyarak kod tekrarını önledik.' },
      { q: 'Resimleri nasıl dinamik yaptık?', a: 'image prop\'u sayesinde her karta farklı bir görsel linki gönderdik.' }
    ]
  }
];

export const projectDigitalCardEN: ArticleSection[] = [
  { type: 'h2', text: 'Project 1: Digital Business Card' },
  { type: 'p', text: 'In this project, we will build a reusable business card component using the power of components and props. Our goal is to design a "ProfileCard" and render multiple people\'s cards by sending different data to it.' },
  { type: 'h3', text: 'Step 1: Building the Component' },
  {
    type: 'codeBlock',
    title: 'ProfileCard.tsx',
    lang: 'tsx',
    code: `interface ProfileProps {
  name: string;
  title: string;
  image: string;
  bio: string;
}

const ProfileCard = ({ name, title, image, bio }: ProfileProps) => {
  return (
    <div className="profile-card">
      <img src={image} alt={name} />
      <h3>{name}</h3>
      <p>{title}</p>
      <p>{bio}</p>
    </div>
  );
};`
  }
];
