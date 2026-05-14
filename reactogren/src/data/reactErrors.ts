export interface ReactError {
  id: string;
  title: string;
  tr: {
    why: string;
    meaning: string;
    fix: string;
  };
  en: {
    why: string;
    meaning: string;
    fix: string;
  };
}

export const reactErrors: ReactError[] = [
  {
    id: 'e1',
    title: 'Too many re-renders',
    tr: {
      why: 'State güncelleyen bir fonksiyonun, render gövdesinde doğrudan çağrılması.',
      meaning: 'React bir sonsuz döngüye girdi. Her render yeni bir render tetikliyor.',
      fix: 'Fonksiyonu bir onClick olayına bağla veya useEffect içine al.'
    },
    en: {
      why: 'Calling a state-updating function directly in the render body.',
      meaning: 'React entered an infinite loop. Every render triggers a new render.',
      fix: 'Wrap the function in an event handler like onClick or use useEffect.'
    }
  },
  {
    id: 'e2',
    title: 'Hooks can only be called inside of the body of a function component',
    tr: {
      why: 'Bir Hook\'un (useState, useEffect vb.) normal bir JS fonksiyonu içinde veya sınıf bileşeninde çağrılması.',
      meaning: 'React Hook\'ları sadece React fonksiyonel bileşenlerinde çalışır.',
      fix: 'Hook\'u bir fonksiyonel bileşenin en üst seviyesine taşı.'
    },
    en: {
      why: 'Calling a Hook (useState, useEffect, etc.) inside a regular JS function or class component.',
      meaning: 'React Hooks only work inside React functional components.',
      fix: 'Move the Hook to the top level of a functional component.'
    }
  },
  {
    id: 'e3',
    title: 'Adjacent JSX elements must be wrapped in an enclosing tag',
    tr: {
      why: 'Birden fazla JSX etiketinin bir kapsayıcı olmadan döndürülmesi.',
      meaning: 'React fonksiyonları sadece tek bir ana eleman döndürebilir.',
      fix: 'Elemanları <div> veya <React.Fragment> (<>...</>) içine al.'
    },
    en: {
      why: 'Returning multiple JSX elements without a wrapper tag.',
      meaning: 'React functions must return a single root element.',
      fix: 'Wrap the elements in a <div> or <React.Fragment> (<>...</>).'
    }
  },
  {
    id: 'e4',
    title: 'Objects are not valid as a React child',
    tr: {
      why: 'Bir JavaScript nesnesini (object) doğrudan JSX içinde süslü parantezle bastırmaya çalışmak.',
      meaning: 'React metin, sayı veya eleman basabilir ama ham nesneleri basamaz.',
      fix: 'Nesnenin bir özelliğine eriş (obj.name) veya JSON.stringify(obj) kullan.'
    },
    en: {
      why: 'Trying to render a plain JavaScript object directly inside JSX with curly braces.',
      meaning: 'React can render text, numbers, or elements, but not raw objects.',
      fix: 'Access a property of the object (obj.name) or use JSON.stringify(obj).'
    }
  },
  {
    id: 'e5',
    title: 'Each child in a list should have a unique "key" prop',
    tr: {
      why: 'map() ile eleman dönerken key özelliği verilmemesi.',
      meaning: 'React hangi elemanın değiştiğini anlamak için benzersiz bir kimliğe ihtiyaç duyar.',
      fix: 'Döngüdeki her elemana id gibi benzersiz bir key değeri ata.'
    },
    en: {
      why: 'Not providing a "key" prop when rendering elements with map().',
      meaning: 'React needs a unique identity to track which elements changed.',
      fix: 'Assign a unique key value (like an id) to each element in the loop.'
    }
  },
  {
    id: 'e6',
    title: 'Rendered more hooks than during the previous render',
    tr: {
      why: 'Hook\'ların bir if bloğu veya döngü içinde çağrılması.',
      meaning: 'Hook sırası değiştiği için React şaşırır.',
      fix: 'Hook\'ları her zaman koşulsuz olarak bileşenin en üstünde çağır.'
    },
    en: {
      why: 'Calling hooks inside an if block or a loop.',
      meaning: 'React gets confused because the order of hooks changed.',
      fix: 'Always call hooks unconditionally at the top of your component.'
    }
  },
  {
    id: 'e7',
    title: 'Cannot update a component while rendering a different component',
    tr: {
      why: 'Bir bileşenin render işlemi sürerken başka bir bileşenin state\'ini değiştirmek.',
      meaning: 'Eşzamanlılık çakışması yaşanıyor.',
      fix: 'State güncellemesini useEffect veya bir olay yöneticisi içine al.'
    },
    en: {
      why: 'Updating the state of a component while another component is rendering.',
      meaning: 'A concurrency conflict is occurring.',
      fix: 'Wrap the state update in a useEffect or an event handler.'
    }
  },
  {
    id: 'e8',
    title: 'useState is not defined',
    tr: {
      why: 'useState veya diğer hook\'ların import edilmeden kullanılması.',
      meaning: 'JavaScript bu ismin ne olduğunu bilmiyor.',
      fix: "import { useState } from 'react'; satırını ekle."
    },
    en: {
      why: 'Using useState or other hooks without importing them.',
      meaning: 'JavaScript doesn\'t know what this name refers to.',
      fix: "Add the line: import { useState } from 'react';"
    }
  },
  {
    id: 'e9',
    title: 'Module not found: Can\'t resolve...',
    tr: {
      why: 'Var olmayan veya yolu yanlış belirtilen bir dosyayı import etmeye çalışmak.',
      meaning: 'Dosya sistemi belirtilen dosyayı bulamadı.',
      fix: 'Dosya yolunu ve ismini (büyük-küçük harf dahil) kontrol et.'
    },
    en: {
      why: 'Trying to import a file that doesn\'t exist or has an incorrect path.',
      meaning: 'The file system could not find the specified file.',
      fix: 'Check the file path and name (including case sensitivity).'
    }
  },
  {
    id: 'e10',
    title: 'React must be in scope when using JSX',
    tr: {
      why: 'Eski React versiyonlarında import React yapılmadan JSX kullanılması.',
      meaning: 'JSX, React.createElement\'e dönüştüğü için React\'e ihtiyaç duyulur.',
      fix: "import React from 'react'; ekle veya React versiyonunu güncelle."
    },
    en: {
      why: 'Using JSX without importing React in older React versions.',
      meaning: 'JSX needs React because it transforms into React.createElement.',
      fix: "Add import React from 'react'; or update your React version."
    }
  },
  {
    id: 'e11',
    title: 'Cannot read property "map" of undefined',
    tr: {
      why: 'map() çağırdığın değişkenin henüz veri gelmediği için boş (undefined) olması.',
      meaning: 'Dizi beklenen yer boş çıktı.',
      fix: 'data && data.map(...) veya data?.map(...) şeklinde kontrol ekle.'
    },
    en: {
      why: 'The variable you are calling map() on is undefined (possibly waiting for data).',
      meaning: 'The expected array is empty/null.',
      fix: 'Use optional chaining: data?.map(...) or a check: data && data.map(...).'
    }
  },
  {
    id: 'e12',
    title: 'Assignment to constant variable',
    tr: {
      why: "const ile tanımlanan bir state'i doğrudan eşittir (=) ile değiştirmeye çalışmak.",
      meaning: 'Sabit bir değişkeni değiştiremezsin.',
      fix: 'State güncellemek için her zaman setState fonksiyonunu kullan.'
    },
    en: {
      why: 'Trying to modify a state defined with const directly using the equals sign (=).',
      meaning: 'You cannot reassign a constant variable.',
      fix: 'Always use the setState function to update state.'
    }
  },
  {
    id: 'e13',
    title: 'SyntheticEvent is reused and performance issues',
    tr: {
      why: "Eski React versiyonlarında event'e asenkron bir işlem içinde erişmeye çalışmak.",
      meaning: 'React event havuzunu temizlediği için veriye ulaşılamıyor.',
      fix: 'e.persist() kullan veya veriyi asenkron işlemden önce bir değişkene al.'
    },
    en: {
      why: 'Trying to access an event within an asynchronous operation in older React versions.',
      meaning: 'React cleans the event pool, so data is lost.',
      fix: 'Use e.persist() or store the value in a variable before the async call.'
    }
  },
  {
    id: 'e14',
    title: 'A component is changing an uncontrolled input to be controlled',
    tr: {
      why: "Bir input'un value değerinin undefined'dan bir string'e dönmesi.",
      meaning: 'Input başlangıçta boş bırakılmış, sonra state atanmış.',
      fix: "useState('') şeklinde başlangıç değeri olarak boş string ver."
    },
    en: {
      why: 'An input value changing from undefined to a string.',
      meaning: 'The input was initially uncontrolled, then became controlled.',
      fix: "Provide an empty string as the initial state: useState('')."
    }
  },
  {
    id: 'e15',
    title: 'React Hook "useState" is called conditionally',
    tr: {
      why: "useState'in bir if bloğu içinde çağrılması.",
      meaning: 'Hooklar her renderda aynı sırada çağrılmalıdır.',
      fix: 'Hooku if bloğunun dışına, bileşenin en üstüne taşı.'
    },
    en: {
      why: 'Calling useState inside an if block.',
      meaning: 'Hooks must be called in the same order every render.',
      fix: 'Move the hook outside the if block, to the top of the component.'
    }
  }
];
