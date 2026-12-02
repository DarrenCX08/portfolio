// =====================================================================
//  SEMUA KONTEN PORTOFOLIO ADA DI FILE INI.
//  Cari "TODO" untuk bagian yang masih placeholder.
//
//  Foto : taruh file di public/photos/, lalu isi mis. '/photos/me.jpg'
//  CV   : file ada di public/CV_Darren_Christopher.pdf (PROFILE.cv)
// =====================================================================

export const COLORS = { red: '#E5483D', yellow: '#F2B630', green: '#2FA864', blue: '#3577D4', grey: '#A3A9B5', ink: '#1C1E24' };
export const TINTS = { red: '#3A1E22', yellow: '#3A3020', green: '#18342A', blue: '#1A2A48', grey: '#2C303C' };

export const PROFILE = {
  name: 'Darren Christopher',
  roles: 'AI Engineer · Frontend Engineer',
  year: 2026,
  github: 'DarrenCX08',
  photo: '/photos/me.jpg',
  bio: 'Computer science student at BINUS University focused on AI and frontend. I build and evaluate deep learning models in Python, and ship apps with Flutter and React. Currently looking for an internship in AI engineering or frontend.',
  status: 'Open to AI / FE internships',
  path: 'AI ⟷ Frontend',
  email: atob('ZGNocmlzdG9waGVyMDhAZ21haWwuY29t'), // base64 supaya tidak terbaca scraper sederhana; ganti: btoa('nama@email.com')
  linkedin: 'https://www.linkedin.com/in/darren-christopher-b7ab64283',
  cv: '/CV_Darren_Christopher.pdf',
};

export const PROJECTS = [
  { key: 'fotoin', web: null, name: 'FOTOIN', short: 'FOTOIN', c: 'red', full: 'gretil3/fotoin', url: 'https://github.com/gretil3/fotoin', desc: 'Hybrid AI product-photography service for Indonesian UMKM: snap a product, pick a category, get marketplace-ready visuals checked by a human.', stack: ['React', 'Vite', 'Node / Express', 'Gemini'], tracks: ['AI', 'FRONTEND'], role: 'CONTRIBUTOR', lang: 'React · Node · Gemini' },
  { key: 'lumina', web: null, name: 'Lumina Scholarships', short: 'Lumina', c: 'yellow', full: 'geraldadli/lumina-scholarships', url: 'https://github.com/geraldadli/lumina-scholarships', desc: 'Free Android app to find verified scholarships, track deadlines, and understand eligibility with Gemini Nano and Firebase AI Logic.', stack: ['Flutter', 'Kotlin', 'Firebase', 'Gemini Nano'], tracks: ['AI', 'FRONTEND'], role: 'CONTRIBUTOR', lang: 'Flutter · Kotlin · Firebase' },
  { key: 'handwriting', web: null, name: 'Indonesian Handwriting Recognition', short: 'Hand­writing', c: 'green', full: 'CygnusXl/indonesian-handwriting-recognition', url: 'https://github.com/CygnusXl/indonesian-handwriting-recognition', desc: 'Handwriting recognition for Indonesian text, built as a team project with a Streamlit app. I built the app UI.', stack: ['Python', 'Computer vision'], tracks: ['AI'], role: 'CONTRIBUTOR', lang: 'Python · CV' },
  { key: 'sentiment', web: null, name: 'IndoSentimentAmat', short: 'Sentiment', c: 'blue', full: 'DarrenCX08/IndoSentimentAmat', url: 'https://github.com/DarrenCX08/IndoSentimentAmat', desc: 'Indonesian sentiment analysis with a fine-tuned IndoBERT: 88.6% macro-F1, 12.7 points above a TF-IDF baseline. Served through a FastAPI REST API with a Streamlit demo and API tests.', stack: ['Python', 'NLP'], tracks: ['AI'], role: 'OWNER', lang: 'Python · NLP' },
  { key: 'gslc', web: null, name: 'GSLC Deep Learning', short: 'Deep Learn', c: 'red', full: 'DarrenCX08/GSLC_Deep-Learning_Darren-Christopher', url: 'https://github.com/DarrenCX08/GSLC_Deep-Learning_Darren-Christopher', desc: 'Deep learning coursework in PyTorch: compared six generative models (DDPM best, FID 12.58) and transfer learning, with ResNet-18 at 97.3% after fine-tuning and EfficientNet-B0 at 99.0%.', stack: ['Python', 'Jupyter Notebook', 'Transfer learning'], tracks: ['AI'], role: 'OWNER', lang: 'Jupyter Notebook' },
];

// Repo yang hanya muncul di halaman Archives (selain PROJECTS).
export const ARCHIVE_EXTRA = [
  { key: 'aniresona', name: 'ANIRESONA', full: 'DarrenCX08/ANIRESONA', url: 'https://github.com/DarrenCX08/ANIRESONA', lang: 'React · Node.js', role: 'OWNER', c: 'yellow' },
];

export const MENU = [
  { key: 'about', label: 'About', c: 'green', path: '/about', title: 'About me', desc: 'Who I am, plus the games, shows and things I love.', items: ['Bio', 'Favorite games', 'Favorite shows', 'Anime', 'Music'] },
  { key: 'projects', label: 'Projects', c: 'red', path: '/projects', title: 'Projects', desc: 'Every repo I have committed to, one medal each.', items: ['FOTOIN', 'Lumina', 'Handwriting', 'IndoSentiment', 'GSLC'] },
  { key: 'stack', label: 'Stack', c: 'yellow', path: '/stack', title: 'Stack & Skills', desc: 'Languages, frameworks and tools, grouped by path.', items: ['Python', 'NLP', 'Computer vision', 'React', 'Flutter', 'Firebase'] },
  { key: 'archives', label: 'Archives', c: 'grey', path: '/archives', title: 'Archives', desc: 'Everything on GitHub, including coursework and experiments.', items: [`${PROJECTS.length + ARCHIVE_EXTRA.length} repositories`, 'Owner + contributor'] },
  { key: 'contact', label: 'Contact', c: 'blue', path: '/contact', title: 'Contact', desc: "Let's build something together.", items: ['GitHub', 'Email', 'LinkedIn', 'CV'] },
];

// Setiap item boleh punya `img`, mis. { name: '...', note: '...', img: '/photos/ooo.jpg' }
// Warna medal sebuah halaman; transisi O Scanner mengikuti warna ini.
export const colorOf = (screen) => MENU.find((item) => item.key === screen)?.c;

export const FAVORITES = [
  { label: 'Games', c: 'red', shape: 'cover', blurb: 'From the Climax Heroes menus that inspired this site to Japanese crime dramas and monster-raising RPGs.', items: [
    { name: 'Kamen Rider Super Climax Heroes', note: 'rider crossover brawler', img: '/covers/climax-heroes.png' },
    { name: 'Judgment', note: 'RGG Studio' , img: '/covers/judgment.jpg' },
    { name: 'Yakuza: Like a Dragon', note: 'RGG Studio', img: '/covers/yakuza-lad.jpg' },
    { name: 'Digimon Story Time Stranger', note: 'monster-raising RPG', img: '/covers/digimon-sts.jpg' },
  ] },
  { label: 'Shows', c: 'yellow', shape: 'cover', blurb: 'Tokusatsu heroes, a charming con-man detective and a Korean military comedy fantasy set in an army kitchen.', items: [
    { name: 'Kamen Rider series', note: 'tokusatsu', img: '/covers/kamen-rider.webp' },
    { name: 'Ultraman', note: 'tokusatsu', img: '/covers/ultraman.webp' },
    { name: 'The Mentalist', note: 'crime drama', img: '/covers/mentalist.jpg' },
    { name: 'The Legend of the Kitchen Soldier', note: 'drama', img: '/covers/kitchen-soldier.png' },
  ] },
  { label: 'Anime', c: 'green', shape: 'cover', blurb: 'Shonen energy, deadpan gags and courtroom drama.', items: [
    { name: 'Black Clover', note: 'shonen', img: '/covers/black-clover.jpg' },
    { name: 'One Punch Man', note: 'action comedy', img: '/covers/one-punch-man.jpg' },
    { name: 'Ace Attorney', note: 'courtroom', img: '/covers/ace-attorney.jpg' },
    { name: 'Gintama', note: 'comedy', img: '/covers/gintama.jpg' },
  ] },
  { label: 'Music', c: 'blue', shape: 'disc', blurb: 'What I listen to while coding. Press play for a 30-second preview.', items: [
    // gain menyamakan kerasnya tiap lagu (RMS ≈ -16 dB) karena preview iTunes tidak sama keras.
    { name: 'Arpeggio', note: '[Alexandros]', img: '/music/arpeggio.jpg', audio: '/music/arpeggio.mp3' },
    { name: 'Hikariare', note: 'BURNOUT SYNDROMES', img: '/music/hikariare.jpg', audio: '/music/hikariare.m4a', gain: 0.82 },
    { name: 'ReI', note: 'THE ORAL CIGARETTES', img: '/music/rel.jpg', audio: '/music/rel.m4a', gain: 0.43 },
    { name: 'Ao to Natsu', note: 'Mrs. GREEN APPLE', img: '/music/ao-to-natsu.jpg', audio: '/music/ao-to-natsu.m4a', gain: 0.38 },
  ] },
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
