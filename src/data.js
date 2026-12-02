// =====================================================================
//  SEMUA KONTEN PORTOFOLIO ADA DI FILE INI.
//  Cari "TODO" untuk bagian yang masih placeholder.
//
//  Foto : taruh file di public/photos/, lalu isi mis. '/photos/me.jpg'
//  CV   : taruh file di public/cv.pdf, lalu isi PROFILE.cv = '/cv.pdf'
// =====================================================================

export const COLORS = { red: '#E5483D', yellow: '#F2B630', green: '#2FA864', blue: '#3577D4', grey: '#A3A9B5', ink: '#1C1E24' };
export const TINTS = { red: '#3A1E22', yellow: '#3A3020', green: '#18342A', blue: '#1A2A48', grey: '#2C303C' };

export const PROFILE = {
  name: 'Darren Christopher',
  roles: 'AI Engineer · Frontend Engineer',
  year: 2026,
  github: 'DarrenCX08',
  photo: '', // TODO: isi, mis. '/photos/me.jpg'
  bio: 'Computer science student building at the meeting point of machine learning and the interfaces people use it through. Write two or three lines here about what drives you.', // TODO: ganti bio
  status: 'Open to AI / FE internships',
  path: 'AI ⟷ Frontend',
  email: '', // TODO: isi, mis. 'nama@email.com'
  linkedin: '', // TODO: isi URL lengkap, mis. 'https://www.linkedin.com/in/username'
  cv: '', // TODO: isi '/cv.pdf' setelah file ditaruh di folder public/
};

export const PROJECTS = [
  { key: 'fotoin', web: null, name: 'FOTOIN', short: 'FOTOIN', c: 'red', full: 'gretil3/fotoin', url: 'https://github.com/gretil3/fotoin', desc: 'Hybrid AI product-photography service for Indonesian UMKM: snap a product, pick a category, get marketplace-ready visuals checked by a human.', stack: ['React', 'Vite', 'Node / Express', 'Gemini'], tracks: ['AI', 'FRONTEND'], role: 'CONTRIBUTOR', lang: 'React · Node · Gemini' },
  { key: 'lumina', web: null, name: 'Lumina Scholarships', short: 'Lumina', c: 'yellow', full: 'geraldadli/lumina-scholarships', url: 'https://github.com/geraldadli/lumina-scholarships', desc: 'Free Android app to find verified scholarships, track deadlines, and understand eligibility with Gemini Nano and Firebase AI Logic.', stack: ['Flutter', 'Kotlin', 'Firebase', 'Gemini Nano'], tracks: ['AI', 'FRONTEND'], role: 'CONTRIBUTOR', lang: 'Flutter · Kotlin · Firebase' },
  // TODO: lengkapi deskripsi
  { key: 'handwriting', web: null, name: 'Indonesian Handwriting Recognition', short: 'Hand­writing', c: 'green', full: 'CygnusXl/indonesian-handwriting-recognition', url: 'https://github.com/CygnusXl/indonesian-handwriting-recognition', desc: 'Handwriting recognition for Indonesian text. Add a one-line summary of the model and your part in it.', stack: ['Python', 'Computer vision'], tracks: ['AI'], role: 'CONTRIBUTOR', lang: 'Python · CV' },
  // TODO: lengkapi deskripsi
  { key: 'sentiment', web: null, name: 'IndoSentimentAmat', short: 'Sentiment', c: 'blue', full: 'DarrenCX08/IndoSentimentAmat', url: 'https://github.com/DarrenCX08/IndoSentimentAmat', desc: 'Indonesian-language sentiment analysis. Add a one-line summary of the dataset and approach.', stack: ['Python', 'NLP'], tracks: ['AI'], role: 'OWNER', lang: 'Python · NLP' },
  { key: 'gslc', web: null, name: 'GSLC Deep Learning', short: 'Deep Learn', c: 'red', full: 'DarrenCX08/GSLC_Deep-Learning_Darren-Christopher', url: 'https://github.com/DarrenCX08/GSLC_Deep-Learning_Darren-Christopher', desc: 'Tugas GSLC Deep Learning tentang Advanced KNN and Transfer Learning', stack: ['Jupyter Notebook', 'KNN', 'Transfer learning'], tracks: ['AI'], role: 'OWNER', lang: 'Jupyter Notebook' },
];

// Repo yang hanya muncul di halaman Archives (selain PROJECTS).
export const ARCHIVE_EXTRA = [
  { key: 'aniresona', name: 'ANIRESONA', full: 'DarrenCX08/ANIRESONA', url: 'https://github.com/DarrenCX08/ANIRESONA', lang: 'Add description', role: 'OWNER', c: 'yellow' }, // TODO: isi lang/deskripsi
];

export const MENU = [
  { key: 'about', label: 'About', c: 'green', path: '/about', title: 'About me', desc: 'Who I am, plus the games, shows and things I love.', items: ['Bio', 'Favorite games', 'Favorite shows', 'Anime', 'Music'] },
  { key: 'projects', label: 'Projects', c: 'red', path: '/projects', title: 'Projects', desc: 'Every repo I have committed to, one medal each.', items: ['FOTOIN', 'Lumina', 'Handwriting', 'IndoSentiment', 'GSLC'] },
  { key: 'stack', label: 'Stack', c: 'yellow', path: '/stack', title: 'Stack & Skills', desc: 'Languages, frameworks and tools, grouped by path.', items: ['Python', 'NLP', 'Computer vision', 'React', 'Flutter', 'Firebase'] },
  { key: 'archives', label: 'Archives', c: 'grey', path: '/archives', title: 'Archives', desc: 'Everything on GitHub, including coursework and experiments.', items: [`${PROJECTS.length + ARCHIVE_EXTRA.length} repositories`, 'Owner + contributor'] },
  { key: 'contact', label: 'Contact', c: 'blue', path: '/contact', title: 'Contact', desc: "Let's build something together.", items: ['GitHub', 'Email', 'LinkedIn', 'CV'] },
];

// Setiap item boleh punya `img`, mis. { name: '...', note: '...', img: '/photos/ooo.jpg' }
// TODO: ganti semua "Your pick"
// Warna medal sebuah halaman; transisi O Scanner mengikuti warna ini.
export const colorOf = (screen) => MENU.find((item) => item.key === screen)?.c;

export const FAVORITES = [
  { label: 'Games', c: 'red', blurb: 'The menus of this site are a love letter to the Climax Heroes games.', items: [{ name: 'Kamen Rider Climax Heroes OOO', note: 'medal menus' }, { name: 'Kamen Rider Climax Heroes Fourze', note: 'switch menus' }, { name: 'Your pick', note: 'why you love it' }, { name: 'Your pick', note: 'why you love it' }] },
  { label: 'Shows', c: 'yellow', blurb: 'Shows that shaped my taste.', items: [{ name: 'Kamen Rider OOO', note: 'medals' }, { name: 'Kamen Rider Fourze', note: 'switches' }, { name: 'Your pick', note: 'why you love it' }, { name: 'Your pick', note: 'why you love it' }] },
  { label: 'Anime', c: 'green', blurb: 'Add a line about the anime you watch.', items: [{ name: 'Your pick', note: '' }, { name: 'Your pick', note: '' }, { name: 'Your pick', note: '' }, { name: 'Your pick', note: '' }] },
  { label: 'Music', c: 'blue', blurb: 'Add what you listen to while coding.', items: [{ name: 'Your pick', note: '' }, { name: 'Your pick', note: '' }, { name: 'Your pick', note: '' }, { name: 'Your pick', note: '' }] },
];

// Binder di halaman Stack (maks. 12 per halaman).
// match = kata yang dicocokkan dengan `stack` pada PROJECTS untuk teks "used in ...".
export const SKILL_PAGES = [
  {
    group: 'AI Engineer',
    heading: 'AI ENGINEER',
    skills: [
      { name: 'Python', ab: 'Py', color: 'red' },
      { name: 'Deep learning', ab: 'DL', color: 'red', match: ['KNN', 'Transfer learning'] },
      { name: 'NLP', ab: 'NLP', color: 'red' },
      { name: 'Computer vision', ab: 'CV', color: 'green' },
      { name: 'Gemini API', ab: 'Gm', color: 'green', match: ['Gemini', 'Gemini Nano'] },
      { name: 'Jupyter', ab: 'Jp', color: 'green', match: ['Jupyter Notebook'] },
    ],
  },
  {
    group: 'Frontend & Tools',
    heading: 'FRONTEND · TOOLS',
    skills: [
      { name: 'React', ab: 'Re', color: 'blue' },
      { name: 'Vite', ab: 'Vi', color: 'blue' },
      { name: 'Flutter', ab: 'Fl', color: 'blue' },
      { name: 'Kotlin', ab: 'Kt', color: 'blue' },
      { name: 'Node / Express', ab: 'Nd', color: 'yellow' },
      { name: 'Firebase', ab: 'Fb', color: 'yellow' },
      { name: 'Git & GitHub', ab: 'Git', color: 'silver', match: [] },
    ],
  },
];

// Warna medal skill (terang di tengah, gelap di tepi).
export const SKILL_FILL = { ...COLORS, silver: '#C8CDD8' };
export const SKILL_DEEP = { red: '#8E1F18', green: '#145C34', yellow: '#9A6A08', blue: '#163E7A', silver: '#6E7584' };

const skillMatch = (skill) => skill.match ?? [skill.name];
export const projectsUsing = (skill) => PROJECTS.filter((p) => p.stack.some((s) => skillMatch(skill).includes(s)));
export const skillsOf = (project) =>
  SKILL_PAGES.flatMap((page) => page.skills).filter((skill) => project.stack.some((s) => skillMatch(skill).includes(s)));

export const CONTACTS = [
  { label: 'GitHub', value: `github.com/${PROFILE.github}`, url: `https://github.com/${PROFILE.github}` },
  { label: 'Email', value: PROFILE.email || 'coming soon', url: PROFILE.email ? `mailto:${PROFILE.email}` : '' },
  { label: 'LinkedIn', value: PROFILE.linkedin ? PROFILE.linkedin.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '') : 'coming soon', url: PROFILE.linkedin },
  { label: 'CV', value: PROFILE.cv ? 'download PDF' : 'coming soon', url: PROFILE.cv },
];

export const shortName = (p) => p.short.replace('­', '');
