// All 28 Arabic letters organized in DLI shape families.
// Each letter has: id, arabic (all 4 forms), name in Spanish,
// transliteration (for audio file naming ONLY — never displayed),
// strokeCount, audioFile.

const LETTER_FAMILIES = [
  {
    id: 'f1', name: 'Familia 1',
    letters: [
      { id: 'ba',  ar: 'ب', forms: ['ب','بـ','ـبـ','ـب'], name: 'Ba',  es: 'como la "b" española',  audio: 'ba.mp3'  },
      { id: 'ta',  ar: 'ت', forms: ['ت','تـ','ـتـ','ـت'], name: 'Ta',  es: 'como la "t" española',  audio: 'ta.mp3'  },
      { id: 'tha', ar: 'ث', forms: ['ث','ثـ','ـثـ','ـث'], name: 'Tha', es: 'como "th" inglesa (thin)', audio: 'tha.mp3' },
    ]
  },
  {
    id: 'f2', name: 'Familia 2',
    letters: [
      { id: 'jim', ar: 'ج', forms: ['ج','جـ','ـجـ','ـج'], name: 'Jim', es: 'como "y" suave en levantino', audio: 'jim.mp3' },
      { id: 'ha',  ar: 'ح', forms: ['ح','حـ','ـحـ','ـح'], name: 'Ha',  es: 'h aspirada profunda',  audio: 'ha.mp3'  },
      { id: 'kha', ar: 'خ', forms: ['خ','خـ','ـخـ','ـخ'], name: 'Kha', es: 'como "j" española',    audio: 'kha.mp3' },
    ]
  },
  {
    id: 'f3', name: 'Familia 3',
    letters: [
      { id: 'dal',  ar: 'د', forms: ['د','د','ـد','ـد'], name: 'Dal',  es: 'como la "d" española', audio: 'dal.mp3'  },
      { id: 'dhal', ar: 'ذ', forms: ['ذ','ذ','ـذ','ـذ'], name: 'Dhal', es: 'como "th" inglesa (the)', audio: 'dhal.mp3' },
    ]
  },
  {
    id: 'f4', name: 'Familia 4',
    letters: [
      { id: 'ra',  ar: 'ر', forms: ['ر','ر','ـر','ـر'], name: 'Ra',  es: 'r vibrante como en español', audio: 'ra.mp3'  },
      { id: 'zay', ar: 'ز', forms: ['ز','ز','ـز','ـز'], name: 'Zay', es: 'como la "z" inglesa',        audio: 'zay.mp3' },
    ]
  },
  {
    id: 'f5', name: 'Familia 5',
    letters: [
      { id: 'sin',  ar: 'س', forms: ['س','سـ','ـسـ','ـس'], name: 'Sin',  es: 'como la "s" española', audio: 'sin.mp3'  },
      { id: 'shin', ar: 'ش', forms: ['ش','شـ','ـشـ','ـش'], name: 'Shin', es: 'como "sh" inglesa',    audio: 'shin.mp3' },
    ]
  },
  {
    id: 'f6', name: 'Familia 6',
    letters: [
      { id: 'sad', ar: 'ص', forms: ['ص','صـ','ـصـ','ـص'], name: 'Sad', es: 's enfática (boca abierta)', audio: 'sad.mp3' },
      { id: 'dad', ar: 'ض', forms: ['ض','ضـ','ـضـ','ـض'], name: 'Dad', es: 'd enfática',              audio: 'dad.mp3' },
    ]
  },
  {
    id: 'f7', name: 'Familia 7',
    letters: [
      { id: 'taa',  ar: 'ط', forms: ['ط','طـ','ـطـ','ـط'], name: 'Taa',  es: 't enfática', audio: 'taa.mp3'  },
      { id: 'dhaa', ar: 'ظ', forms: ['ظ','ظـ','ـظـ','ـظ'], name: 'Dhaa', es: 'dh enfática', audio: 'dhaa.mp3' },
    ]
  },
  {
    id: 'f8', name: 'Familia 8',
    letters: [
      { id: 'ain',  ar: 'ع', forms: ['ع','عـ','ـعـ','ـع'], name: 'Ain',  es: 'constricción de garganta (sin equivalente)', audio: 'ain.mp3'  },
      { id: 'ghain',ar: 'غ', forms: ['غ','غـ','ـغـ','ـغ'], name: 'Ghain',es: 'como "r" francesa',                          audio: 'ghain.mp3' },
    ]
  },
  {
    id: 'f9', name: 'Familia 9',
    letters: [
      { id: 'fa',  ar: 'ف', forms: ['ف','فـ','ـفـ','ـف'], name: 'Fa',  es: 'como la "f" española', audio: 'fa.mp3'  },
      { id: 'qaf', ar: 'ق', forms: ['ق','قـ','ـقـ','ـق'], name: 'Qaf', es: 'k gutural profunda',   audio: 'qaf.mp3' },
    ]
  },
  {
    id: 'f10', name: 'Familia 10',
    letters: [
      { id: 'kaf', ar: 'ك', forms: ['ك','كـ','ـكـ','ـك'], name: 'Kaf', es: 'como la "k" española', audio: 'kaf.mp3' },
      { id: 'lam', ar: 'ل', forms: ['ل','لـ','ـلـ','ـل'], name: 'Lam', es: 'como la "l" española', audio: 'lam.mp3' },
      { id: 'mim', ar: 'م', forms: ['م','مـ','ـمـ','ـم'], name: 'Mim', es: 'como la "m" española', audio: 'mim.mp3' },
      { id: 'nun', ar: 'ن', forms: ['ن','نـ','ـنـ','ـن'], name: 'Nun', es: 'como la "n" española', audio: 'nun.mp3' },
    ]
  },
  {
    id: 'f11', name: 'Familia 11',
    letters: [
      { id: 'haa',    ar: 'ه', forms: ['ه','هـ','ـهـ','ـه'], name: 'Haa',    es: 'h suave (como en inglés)', audio: 'haa.mp3'    },
      { id: 'waw',    ar: 'و', forms: ['و','و','ـو','ـو'],   name: 'Waw',    es: 'como "w" o vocal "u"',      audio: 'waw.mp3'    },
      { id: 'ya',     ar: 'ي', forms: ['ي','يـ','ـيـ','ـي'], name: 'Ya',     es: 'como "y" o vocal "i"',      audio: 'ya.mp3'     },
      { id: 'hamza',  ar: 'ء', forms: ['ء','أ','ـأ','ئ'],    name: 'Hamza',  es: 'parada glotal (corte de voz)', audio: 'hamza.mp3' },
      { id: 'alif',   ar: 'ا', forms: ['ا','أ','ـا','ـا'],   name: 'Alif',   es: 'portadora de vocal larga "a"', audio: 'alif.mp3'  },
    ]
  },
];

const DIACRITICS = [
  { id: 'fatha',  ar: 'َ',  name: 'Fatha',  es: 'vocal corta "a"' },
  { id: 'damma',  ar: 'ُ',  name: 'Damma',  es: 'vocal corta "u"' },
  { id: 'kasra',  ar: 'ِ',  name: 'Kasra',  es: 'vocal corta "i"' },
  { id: 'sukun',  ar: 'ْ',  name: 'Sukun',  es: 'sin vocal' },
  { id: 'shadda', ar: 'ّ',  name: 'Shadda', es: 'consonante doble' },
];

// Flat list for quick lookup
const ALL_LETTERS = LETTER_FAMILIES.flatMap(f => f.letters);

// 300 core Levantine vocabulary words (first 50 — expand in subsequent tasks)
const VOCABULARY = [
  { id: 'w001', ar: 'مرحبا',    es: 'hola',                    audio: 'marhaba.mp3',    family: 'saludos' },
  { id: 'w002', ar: 'شكراً',    es: 'gracias',                 audio: 'shukran.mp3',    family: 'saludos' },
  { id: 'w003', ar: 'من فضلك',  es: 'por favor',               audio: 'min_fadlak.mp3', family: 'saludos' },
  { id: 'w004', ar: 'آسف',      es: 'lo siento',               audio: 'aasif.mp3',      family: 'saludos' },
  { id: 'w005', ar: 'نعم',      es: 'sí',                      audio: 'naam.mp3',       family: 'basico'  },
  { id: 'w006', ar: 'لا',       es: 'no',                      audio: 'la.mp3',         family: 'basico'  },
  { id: 'w007', ar: 'بدي',      es: 'quiero / necesito',       audio: 'biddi.mp3',      family: 'basico'  },
  { id: 'w008', ar: 'فيه',      es: 'hay / existe',            audio: 'fiye.mp3',       family: 'basico'  },
  { id: 'w009', ar: 'كيفك',     es: '¿cómo estás?',            audio: 'kifak.mp3',      family: 'saludos' },
  { id: 'w010', ar: 'منيح',     es: 'bien / bueno',            audio: 'mnih.mp3',       family: 'basico'  },
  { id: 'w011', ar: 'كتير',     es: 'mucho / muy',             audio: 'ktir.mp3',       family: 'basico'  },
  { id: 'w012', ar: 'شوي',      es: 'un poco / despacio',      audio: 'shway.mp3',      family: 'basico'  },
  { id: 'w013', ar: 'وين',      es: 'dónde',                   audio: 'wayn.mp3',       family: 'preguntas' },
  { id: 'w014', ar: 'شو',       es: 'qué',                     audio: 'shu.mp3',        family: 'preguntas' },
  { id: 'w015', ar: 'مين',      es: 'quién',                   audio: 'meen.mp3',       family: 'preguntas' },
  { id: 'w016', ar: 'كيف',      es: 'cómo',                    audio: 'kif.mp3',        family: 'preguntas' },
  { id: 'w017', ar: 'لما',      es: 'cuando',                  audio: 'lamma.mp3',      family: 'preguntas' },
  { id: 'w018', ar: 'ليش',      es: 'por qué',                 audio: 'laysh.mp3',      family: 'preguntas' },
  { id: 'w019', ar: 'بيت',      es: 'casa',                    audio: 'bayt.mp3',       family: 'lugares'  },
  { id: 'w020', ar: 'شارع',     es: 'calle',                   audio: 'shara3.mp3',     family: 'lugares'  },
  { id: 'w021', ar: 'دكان',     es: 'tienda',                  audio: 'dukkan.mp3',     family: 'lugares'  },
  { id: 'w022', ar: 'مطعم',     es: 'restaurante',             audio: 'mat3am.mp3',     family: 'lugares'  },
  { id: 'w023', ar: 'مستشفى',   es: 'hospital',                audio: 'mustashfa.mp3',  family: 'lugares'  },
  { id: 'w024', ar: 'أكل',      es: 'comida / comer',          audio: 'akl.mp3',        family: 'comida'   },
  { id: 'w025', ar: 'ماي',      es: 'agua',                    audio: 'may.mp3',        family: 'comida'   },
  { id: 'w026', ar: 'خبز',      es: 'pan',                     audio: 'khubz.mp3',      family: 'comida'   },
  { id: 'w027', ar: 'حمص',      es: 'hummus',                  audio: 'hummus.mp3',     family: 'comida'   },
  { id: 'w028', ar: 'زيت زيتون', es: 'aceite de oliva',        audio: 'zayt_zaytun.mp3',family: 'comida'   },
  { id: 'w029', ar: 'أنا',      es: 'yo',                      audio: 'ana.mp3',        family: 'pronombres' },
  { id: 'w030', ar: 'إنت',      es: 'tú (masc.)',              audio: 'inta.mp3',       family: 'pronombres' },
  { id: 'w031', ar: 'إنتِ',     es: 'tú (fem.)',               audio: 'inti.mp3',       family: 'pronombres' },
  { id: 'w032', ar: 'هو',       es: 'él',                      audio: 'huwwe.mp3',      family: 'pronombres' },
  { id: 'w033', ar: 'هي',       es: 'ella',                    audio: 'hiyye.mp3',      family: 'pronombres' },
  { id: 'w034', ar: 'نحنا',     es: 'nosotros',                audio: 'nihna.mp3',      family: 'pronombres' },
  { id: 'w035', ar: 'هنن',      es: 'ellos/ellas',             audio: 'hinnen.mp3',     family: 'pronombres' },
  { id: 'w036', ar: 'روح',      es: 'ir / ve',                 audio: 'ruh.mp3',        family: 'verbos' },
  { id: 'w037', ar: 'جاي',      es: 'venir / viniendo',        audio: 'jay.mp3',        family: 'verbos' },
  { id: 'w038', ar: 'شاف',      es: 'ver / vio',               audio: 'shaf.mp3',       family: 'verbos' },
  { id: 'w039', ar: 'حكى',      es: 'hablar / habló',          audio: 'haka.mp3',       family: 'verbos' },
  { id: 'w040', ar: 'عرف',      es: 'saber / supo',            audio: '3araf.mp3',      family: 'verbos' },
  { id: 'w041', ar: 'قديش',     es: '¿cuánto cuesta?',         audio: 'adesh.mp3',      family: 'mercado' },
  { id: 'w042', ar: 'غالي',     es: 'caro',                    audio: 'ghali.mp3',      family: 'mercado' },
  { id: 'w043', ar: 'رخيص',     es: 'barato',                  audio: 'rkhis.mp3',      family: 'mercado' },
  { id: 'w044', ar: 'كبير',     es: 'grande',                  audio: 'kbir.mp3',       family: 'descripciones' },
  { id: 'w045', ar: 'صغير',     es: 'pequeño',                 audio: 'zghir.mp3',      family: 'descripciones' },
  { id: 'w046', ar: 'حلو',      es: 'bonito / dulce / bueno',  audio: 'helo.mp3',       family: 'descripciones' },
  { id: 'w047', ar: 'زعلان',    es: 'enojado / triste',        audio: 'za3lan.mp3',     family: 'emociones' },
  { id: 'w048', ar: 'مبسوط',    es: 'contento / feliz',        audio: 'mabsut.mp3',     family: 'emociones' },
  { id: 'w049', ar: 'تعبان',    es: 'cansado',                 audio: 'ta3ban.mp3',     family: 'emociones' },
  { id: 'w050', ar: 'اليوم',    es: 'hoy',                     audio: 'alyom.mp3',      family: 'tiempo'  },
];
