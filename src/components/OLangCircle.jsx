import PATHS from './oLangPaths.js';

// Lambang O Lang Circle di akhir transisi: `name` = tatoba, tajador, latorartar, gatakiriba, sagohzo, atau shauta.
export default function OLangCircle({ name }) {
  return (
    <>
      <circle r="232" fill="#111214" stroke="#050608" strokeWidth="6" />
      {PATHS[name].map(([fill, d]) => (
        <path key={fill} d={d} fill={fill} fillRule="evenodd" />
      ))}
    </>
  );
}
