import type { Lang } from './engine/i18n';

/** Words on the site itself (menus, headings, buttons). Story words live in stories/ and stories/i18n/. */
export type Words = Record<Lang, string>;

export const SITE = {
  headline: {
    en: 'The Bible in JavaScript',
    te: 'JavaScriptలో బైబిల్',
    ta: 'JavaScript-இல் வேதாகமம்',
    es: 'La Biblia en JavaScript',
    id: 'Alkitab dalam JavaScript',
  },
  tagline: {
    en: 'Ancient stories, nothing to install. Short films that open the Bible to everyone, in five languages.',
    te: 'ప్రాచీన కథలు, ఇన్‌స్టాల్ చేయాల్సిన పని లేదు. బైబిల్‌ను అందరికీ చేరువ చేసే చిన్న చిత్రాలు, ఐదు భాషల్లో.',
    ta: 'பழங்காலக் கதைகள், எதையும் நிறுவத் தேவையில்லை. வேதாகமத்தை அனைவருக்கும் கொண்டு சேர்க்கும் குறும்படங்கள், ஐந்து மொழிகளில்.',
    es: 'Historias milenarias, sin instalar nada. Cortos que acercan la Biblia a todos, en cinco idiomas.',
    id: 'Kisah-kisah kuno, tanpa perlu instal apa pun. Film pendek yang mendekatkan Alkitab kepada semua orang, dalam lima bahasa.',
  },
  start: { en: 'Start at the beginning', te: 'మొదటి నుండి చూడండి', ta: 'தொடக்கத்திலிருந்து பார்க்க', es: 'Empezar por el principio', id: 'Mulai dari awal' },
  old: { en: 'Old Testament', te: 'పాత నిబంధన', ta: 'பழைய ஏற்பாடு', es: 'Antiguo Testamento', id: 'Perjanjian Lama' },
  new: { en: 'New Testament', te: 'కొత్త నిబంధన', ta: 'புதிய ஏற்பாடு', es: 'Nuevo Testamento', id: 'Perjanjian Baru' },
  all: { en: 'All stories', te: 'అన్ని కథలు', ta: 'எல்லா கதைகளும்', es: 'Todas las historias', id: 'Semua cerita' },
  more: { en: 'More stories', te: 'మరిన్ని కథలు', ta: 'மேலும் கதைகள்', es: 'Más historias', id: 'Cerita lainnya' },
  previous: { en: 'Previous story', te: 'మునుపటి కథ', ta: 'முந்தைய கதை', es: 'Historia anterior', id: 'Cerita sebelumnya' },
  next: { en: 'Next story', te: 'తదుపరి కథ', ta: 'அடுத்த கதை', es: 'Siguiente historia', id: 'Cerita berikutnya' },
  again: { en: 'Watch again', te: 'మళ్ళీ చూడండి', ta: 'மீண்டும் பார்க்க', es: 'Ver otra vez', id: 'Tonton lagi' },
  language: { en: 'Language', te: 'భాష', ta: 'மொழி', es: 'Idioma', id: 'Bahasa' },
  timeline: { en: 'Story timeline', te: 'కథల కాలక్రమం', ta: 'கதைகளின் காலவரிசை', es: 'Línea del tiempo', id: 'Lini masa cerita' },
  top: { en: 'Back to top', te: 'పైకి వెళ్ళండి', ta: 'மேலே செல்ல', es: 'Volver arriba', id: 'Kembali ke atas' },
  close: { en: 'Close', te: 'మూసివేయండి', ta: 'மூடு', es: 'Cerrar', id: 'Tutup' },
  mode: { en: 'Colours', te: 'రంగులు', ta: 'வண்ணங்கள்', es: 'Colores', id: 'Warna' },
  light: { en: 'Light mode', te: 'లైట్ మోడ్', ta: 'ஒளிப் பயன்முறை', es: 'Modo claro', id: 'Mode terang' },
  christmas: { en: 'Christmas mode', te: 'క్రిస్మస్ మోడ్', ta: 'கிறிஸ்துமஸ் பயன்முறை', es: 'Modo Navidad', id: 'Mode Natal' },
  firstChristmas: { en: 'The first Christmas', te: 'మొదటి క్రిస్మస్', ta: 'முதல் கிறிஸ்துமஸ்', es: 'La primera Navidad', id: 'Natal yang pertama' },
  watchChristmas: { en: 'Watch the Christmas story', te: 'క్రిస్మస్ కథ చూడండి', ta: 'கிறிஸ்துமஸ் கதையைப் பார்க்க', es: 'Ver la historia de Navidad', id: 'Tonton kisah Natal' },
  dark: { en: 'Dark mode', te: 'డార్క్ మోడ్', ta: 'இருண்ட பயன்முறை', es: 'Modo oscuro', id: 'Mode gelap' },
  crossing: {
    en: 'The sea opened, and they walked through',
    te: 'సముద్రం చీలింది, వారు నడిచి దాటారు',
    ta: 'கடல் பிளந்தது, அவர்கள் நடந்து சென்றார்கள்',
    es: 'El mar se abrió, y ellos cruzaron a pie',
    id: 'Laut terbelah, dan mereka berjalan melaluinya',
  },
  watch: { en: 'Watch the story', te: 'కథ చూడండి', ta: 'கதையைப் பார்க்க', es: 'Ver la historia', id: 'Tonton ceritanya' },
  menu: { en: 'Menu', te: 'మెనూ', ta: 'மெனு', es: 'Menú', id: 'Menu' },
  footer: {
    en: 'Retold simply, for all ages. Each story lists its Bible passage, so you can read the full account.',
    te: 'అన్ని వయసుల వారికి సులభంగా చెప్పిన కథలు. పూర్తి వృత్తాంతం చదవడానికి ప్రతి కథలో బైబిల్ భాగం ఇవ్వబడింది.',
    ta: 'எல்லா வயதினருக்கும் எளிமையாகச் சொல்லப்பட்ட கதைகள். முழு வரலாற்றையும் படிக்க, ஒவ்வொரு கதையிலும் வேதாகமப் பகுதி தரப்பட்டுள்ளது.',
    es: 'Contadas con sencillez, para todas las edades. Cada historia indica su pasaje bíblico, para que puedas leer el relato completo.',
    id: 'Diceritakan dengan sederhana untuk segala usia. Setiap cerita mencantumkan bagian Alkitabnya, agar kamu bisa membaca kisah lengkapnya.',
  },
} satisfies Record<string, Words>;

const MERRY: Words = { en: 'Merry Christmas!', te: 'క్రిస్మస్ శుభాకాంక్షలు!', ta: 'கிறிஸ்துமஸ் வாழ்த்துகள்!', es: '¡Feliz Navidad!', id: 'Selamat Natal!' };

/** Days left until Christmas, or the greeting from Christmas Day on. */
export function christmasCount(lang: Lang, n: number): string {
  if (n <= 0) return MERRY[lang];
  return {
    en: `${n} ${n === 1 ? 'day' : 'days'} until Christmas`,
    te: `క్రిస్మస్‌కు ఇంకా ${n} ${n === 1 ? 'రోజు' : 'రోజులు'}`,
    ta: `கிறிஸ்துமஸுக்கு இன்னும் ${n} ${n === 1 ? 'நாள்' : 'நாட்கள்'}`,
    es: n === 1 ? 'Falta 1 día para Navidad' : `Faltan ${n} días para Navidad`,
    id: `${n} hari lagi menuju Natal`,
  }[lang];
}

/** Chapters of the home page: each starts at the story named here and runs to the next one. */
export const CHAPTERS: Record<string, Words> = {
  creation: { en: 'In the beginning', te: 'ఆదిలో', ta: 'ஆதியிலே', es: 'En el principio', id: 'Pada mulanya' },
  abraham: { en: 'A family and a promise', te: 'ఒక కుటుంబం, ఒక వాగ్దానం', ta: 'ஒரு குடும்பம், ஒரு வாக்குறுதி', es: 'Una familia y una promesa', id: 'Sebuah keluarga dan sebuah janji' },
  'baby-moses': { en: 'Moses leads the way', te: 'మోషే నడిపించాడు', ta: 'மோசே வழிநடத்துகிறார்', es: 'Moisés guía el camino', id: 'Musa memimpin jalan' },
  jericho: { en: 'A land to call home', te: 'సొంత దేశం', ta: 'சொந்த தேசம்', es: 'Una tierra propia', id: 'Tanah untuk pulang' },
  elijah: { en: 'Brave and faithful', te: 'ధైర్యం, విశ్వాసం', ta: 'தைரியமும் விசுவாசமும்', es: 'Valientes y fieles', id: 'Berani dan setia' },
  'birth-of-jesus': { en: 'Jesus comes', te: 'యేసు వచ్చాడు', ta: 'இயேசு வருகிறார்', es: 'Llega Jesús', id: 'Yesus datang' },
  'water-into-wine': { en: 'Signs and wonders', te: 'సూచనలు, అద్భుతాలు', ta: 'அடையாளங்களும் அற்புதங்களும்', es: 'Señales y prodigios', id: 'Tanda dan mukjizat' },
  'good-samaritan': { en: 'Stories Jesus told', te: 'యేసు చెప్పిన కథలు', ta: 'இயேசு சொன்ன கதைகள்', es: 'Historias que contó Jesús', id: 'Cerita yang Yesus sampaikan' },
  zacchaeus: { en: 'The road to the cross', te: 'సిలువ మార్గం', ta: 'சிலுவைக்கான பாதை', es: 'El camino a la cruz', id: 'Jalan menuju salib' },
};
