import {
  siClaude, siCss, siDart, siFastapi, siFirebase, siFlutter, siGit, siHtml5, siHuggingface, siJavascript,
  siJupyter, siNodedotjs, siPytest, siPython, siPytorch, siReact, siReplicate, siScikitlearn, siStreamlit, siVite,
} from 'simple-icons';

// Logo brand dari simple-icons (path 24x24). Tiga skill konseptual tidak punya logo, jadi digambar sendiri.
const BRAND = {
  python: siPython, pytorch: siPytorch, scikitlearn: siScikitlearn, huggingface: siHuggingface, fastapi: siFastapi,
  streamlit: siStreamlit, jupyter: siJupyter, replicate: siReplicate, react: siReact, vite: siVite,
  javascript: siJavascript, html5: siHtml5, css: siCss, flutter: siFlutter, dart: siDart, nodejs: siNodedotjs,
  firebase: siFirebase, git: siGit, pytest: siPytest, claude: siClaude,
};

const NODES = [[5, 6], [5, 12], [5, 18], [12, 9], [12, 15], [19, 12]];
const LINKS = [[0, 3], [0, 4], [1, 3], [1, 4], [2, 3], [2, 4], [3, 5], [4, 5]];

const CUSTOM = {
  // jaringan saraf: 3 - 2 - 1 node
  deeplearning: (
    <>
      <g stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
        {LINKS.map(([a, b]) => <line key={`${a}-${b}`} x1={NODES[a][0]} y1={NODES[a][1]} x2={NODES[b][0]} y2={NODES[b][1]} />)}
      </g>
      {NODES.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="2.4" />)}
    </>
  ),
  // gelembung percakapan
  nlp: (
    <>
      <path d="M4 4.5h16a1.5 1.5 0 0 1 1.5 1.5v9a1.5 1.5 0 0 1-1.5 1.5h-8.5L6 21v-4.5H4A1.5 1.5 0 0 1 2.5 15V6A1.5 1.5 0 0 1 4 4.5z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M7 9.5h10M7 12.8h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </>
  ),
  // mata
  vision: (
    <>
      <path d="M1.8 12S5.7 5.5 12 5.5 22.2 12 22.2 12 18.3 18.5 12 18.5 1.8 12 1.8 12z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="12" cy="12" r="3.2" />
    </>
  ),
};

// Bisa dipakai di HTML maupun di dalam <svg> lain (x, y, size dipakai untuk penempatan).
export default function SkillIcon({ icon, size, x, y, className }) {
  const brand = BRAND[icon];
  return (
    <svg className={className} viewBox="0 0 24 24" width={size} height={size} x={x} y={y} fill="currentColor" aria-hidden="true" focusable="false">
      {brand ? <path d={brand.path} /> : CUSTOM[icon]}
    </svg>
  );
}
