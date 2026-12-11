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
  { key: 'fotoin', web: '/sites/fotoin/index.html', shot: '/projects/fotoin.jpg', name: 'FOTOIN', short: 'FOTOIN', c: 'red', full: 'gretil3/fotoin', url: 'https://github.com/gretil3/fotoin', desc: 'Hybrid AI product-photography service for Indonesian UMKM: snap a product, pick a category, get marketplace-ready visuals checked by a human. I integrated the Replicate API.', stack: ['React', 'Vite', 'Node.js', 'Replicate API'], tracks: ['AI', 'FRONTEND'], role: 'CONTRIBUTOR', lang: 'React · Node · Replicate' },
  { key: 'lumina', web: '/sites/lumina/index.html', shot: '/projects/lumina.jpg', name: 'Lumina Scholarships', short: 'Lumina', c: 'yellow', full: 'geraldadli/lumina-scholarships', url: 'https://github.com/geraldadli/lumina-scholarships', desc: 'Free Android app to find verified scholarships. I built login, scholarship search, the checklist and the Ask AI screen, and fixed account data isolation, offline mode and AI privacy, with tests.', stack: ['Flutter', 'Dart', 'Firebase'], tracks: ['AI', 'FRONTEND'], role: 'CONTRIBUTOR', lang: 'Flutter · Dart · Firebase' },
  { key: 'handwriting', web: '/sites/handwriting/index.html', shot: '/projects/handwriting.jpg', name: 'Indonesian Handwriting Recognition', short: 'Hand\u00ADwriting', c: 'green', full: 'CygnusXl/indonesian-handwriting-recognition', url: 'https://github.com/CygnusXl/indonesian-handwriting-recognition', desc: 'Handwriting recognition for Indonesian text, built as a team project with a Streamlit app. I built the app UI.', stack: ['Python', 'Streamlit', 'Computer vision'], tracks: ['AI'], role: 'CONTRIBUTOR', lang: 'Python · Streamlit' },
  { key: 'sentiment', web: '/sites/sentiment/index.html', shot: '/projects/sentiment.jpg', name: 'IndoSentimentAmat', short: 'Sentiment', c: 'blue', full: 'DarrenCX08/IndoSentimentAmat', url: 'https://github.com/DarrenCX08/IndoSentimentAmat', desc: 'Indonesian sentiment analysis with a fine-tuned IndoBERT: 88.6% macro-F1, 12.7 points above a TF-IDF baseline. Served through a FastAPI REST API with a Streamlit demo and API tests.', stack: ['Python', 'Hugging Face', 'NLP', 'FastAPI', 'Streamlit', 'pytest'], tracks: ['AI'], role: 'OWNER', lang: 'IndoBERT · FastAPI' },
  { key: 'gslc', web: null, name: 'GSLC Deep Learning', short: 'Deep Learn', c: 'red', full: 'DarrenCX08/GSLC_Deep-Learning_Darren-Christopher', url: 'https://github.com/DarrenCX08/GSLC_Deep-Learning_Darren-Christopher', desc: 'Deep learning coursework in PyTorch: compared six generative models (DDPM best, FID 12.58) and transfer learning, with ResNet-18 at 97.3% after fine-tuning and EfficientNet-B0 at 99.0%.', stack: ['Python', 'PyTorch', 'Deep learning', 'Computer vision', 'Jupyter'], tracks: ['AI'], role: 'OWNER', lang: 'PyTorch' },
  { key: 'aniresona', web: '/sites/anima-resona/index.html', shot: '/projects/anima-resona.jpg', name: 'Anima Resona', short: 'Anima', c: 'yellow', full: 'DarrenCX08/ANIRESONA', url: 'https://github.com/DarrenCX08/ANIRESONA', desc: 'Web card game built with React and Node.js. I wrote a standalone rules engine and an AI-vs-AI simulator used to balance the game.', stack: ['React', 'JavaScript', 'Node.js'], tracks: ['FRONTEND'], role: 'OWNER', lang: 'React · Node.js' },
  { key: 'civiceye', web: 'https://civic-eye-azure.vercel.app', shot: '/projects/civiceye.jpg', name: 'CivicEye', short: 'CivicEye', c: 'blue', full: 'geraldadli/CivicEye', url: 'https://github.com/geraldadli/CivicEye', desc: 'Mobile-first web app where volunteers report civic issues, join field tasks and earn rewards, and staff manage the reports. Team won Best Commercial Potential at Computer Science Festival 2026. I contributed to the UI and ran user testing.', stack: ['React', 'Vite'], tracks: ['FRONTEND'], role: 'CONTRIBUTOR', lang: 'React · UI · User testing' },
];

// Repo yang hanya muncul di halaman Archives (selain PROJECTS).
export const ARCHIVE_EXTRA = [];

export const MENU = [
  { key: 'about', label: 'About', c: 'green', title: 'About me', desc: 'Who I am, plus the games, shows and things I love.', items: ['Bio', 'Favorite games', 'Favorite shows', 'Anime', 'Music'] },
  { key: 'projects', label: 'Projects', c: 'red', title: 'Projects', desc: 'Every repo I have committed to, filed as a case with its own Gaia Memory.', items: ['FOTOIN', 'Lumina', 'Handwriting', 'IndoSentiment', 'GSLC', 'Anima Resona', 'CivicEye'] },
  { key: 'stack', label: 'Stack', c: 'yellow', title: 'Stack & Skills', desc: 'Languages, frameworks and tools, grouped by path.', items: ['Python', 'PyTorch', 'Hugging Face', 'React', 'Flutter', 'Firebase'] },
  { key: 'archives', label: 'Archives', c: 'grey', title: 'Archives', desc: 'Everything on GitHub, including coursework and experiments.', items: [`${PROJECTS.length + ARCHIVE_EXTRA.length} repositories`, 'Owner + contributor'] },
  { key: 'contact', label: 'Contact', c: 'blue', title: 'Contact', desc: "Let's build something together.", items: ['GitHub', 'Email', 'LinkedIn', 'CV'] },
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
      { name: 'Python', icon: 'python', color: 'red' },
      { name: 'PyTorch', icon: 'pytorch', color: 'red' },
      { name: 'scikit-learn', icon: 'scikitlearn', color: 'red' },
      { name: 'Hugging Face', icon: 'huggingface', color: 'red' },
      { name: 'Deep learning', icon: 'deeplearning', color: 'red' },
      { name: 'NLP', icon: 'nlp', color: 'red' },
      { name: 'Computer vision', icon: 'vision', color: 'red' },
      { name: 'FastAPI', icon: 'fastapi', color: 'green' },
      { name: 'Streamlit', icon: 'streamlit', color: 'green' },
      { name: 'Jupyter', icon: 'jupyter', color: 'green' },
      { name: 'Replicate API', icon: 'replicate', color: 'green' },
    ],
  },
  {
    group: 'Frontend & Tools',
    heading: 'FRONTEND · TOOLS',
    skills: [
      { name: 'React', icon: 'react', color: 'blue' },
      { name: 'Vite', icon: 'vite', color: 'blue' },
      { name: 'JavaScript', icon: 'javascript', color: 'blue' },
      { name: 'HTML', icon: 'html5', color: 'blue', note: 'web fundamentals' },
      { name: 'CSS', icon: 'css', color: 'blue', note: 'web fundamentals' },
      { name: 'Flutter', icon: 'flutter', color: 'blue' },
      { name: 'Dart', icon: 'dart', color: 'blue' },
      { name: 'Node.js', icon: 'nodejs', color: 'yellow' },
      { name: 'Firebase', icon: 'firebase', color: 'yellow' },
      { name: 'Git & GitHub', icon: 'git', color: 'silver', match: [], note: 'version control for every project' },
      { name: 'pytest', icon: 'pytest', color: 'silver' },
      { name: 'Claude Code', icon: 'claude', color: 'silver', match: [], note: 'AI-assisted coding in daily work' },
    ],
  },
];

// Arti warna medal di halaman Stack. Urutan = urutan legenda.
export const SKILL_CATEGORIES = [
  { color: 'red', label: 'Machine Learning', note: 'Python, deep learning, NLP and vision models' },
  { color: 'green', label: 'AI Apps & APIs', note: 'Serving and demoing models: APIs, UIs, notebooks' },
  { color: 'blue', label: 'Frontend', note: 'Web and mobile interfaces' },
  { color: 'yellow', label: 'Backend & Cloud', note: 'Servers and managed services' },
  { color: 'silver', label: 'Dev Tools', note: 'Version control, testing and AI coding' },
];

// Warna medal skill (terang di tengah, gelap di tepi).
export const SKILL_FILL = { ...COLORS, silver: '#C8CDD8' };
export const SKILL_DEEP = { red: '#8E1F18', green: '#145C34', yellow: '#9A6A08', blue: '#163E7A', silver: '#6E7584' };

const skillMatch = (skill) => skill.match ?? [skill.name];
export const projectsUsing = (skill) => PROJECTS.filter((p) => p.stack.some((s) => skillMatch(skill).includes(s)));
const TRAY_SLOTS = 6; // baki Taja Spinner hanya muat 6
const matching = (project) => SKILL_PAGES.flatMap((page) => page.skills).filter((skill) => project.stack.some((s) => skillMatch(skill).includes(s)));
export const skillsOf = (project) => matching(project).slice(0, TRAY_SLOTS);

// Cukup sekali saat dev, bukan di tiap render.
if (import.meta.env.DEV) {
  PROJECTS.forEach((p) => {
    const all = matching(p);
    if (all.length > TRAY_SLOTS) console.warn(`${p.name}: ${all.length} skills, tray shows only ${TRAY_SLOTS} (dropped: ${all.slice(TRAY_SLOTS).map((x) => x.name).join(', ')})`);
  });
}

export const CONTACTS = [
  { label: 'GitHub', value: `github.com/${PROFILE.github}`, url: `https://github.com/${PROFILE.github}` },
  { label: 'Email', value: PROFILE.email || 'coming soon', url: PROFILE.email ? `mailto:${PROFILE.email}` : '' },
  { label: 'LinkedIn', value: PROFILE.linkedin ? PROFILE.linkedin.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '') : 'coming soon', url: PROFILE.linkedin },
  { label: 'CV', value: PROFILE.cv ? 'download PDF' : 'coming soon', url: PROFILE.cv },
];

export const shortName = (p) => p.short.replace('­', '');

// Gaia Library di halaman Projects: kata kunci = semua isi `stack`, urut abjad.
export const LIBRARY = [...new Set(PROJECTS.flatMap((p) => p.stack))].sort((a, b) => a.localeCompare(b));
export const inLibrary = (project, keyword) => !keyword || project.stack.includes(keyword);
