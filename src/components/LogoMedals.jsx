import LOGOS from './logoPaths.js';

// Gambar medali bergaya logo: logo satu warna pada muka medali yang gelap.
// Dipakai Kuwagata, Kamakiri, Batta (Gatakiriba), Sai, Gorilla, Zou (Sagohzo), serta Shachi, Unagi, Tako (Shauta).
// Path-nya (jari-jari cincin 64) ada di logoPaths.js.
const logoArt = (key) =>
  function LogoArt() {
    return <path d={LOGOS[key].d} fill={LOGOS[key].color} fillRule="evenodd" />;
  };

export const KuwagataArt = logoArt('kuwagata');
export const KamakiriArt = logoArt('kamakiri');
export const BattaArt = logoArt('batta');
export const SaiArt = logoArt('sai');
export const GorillaArt = logoArt('gorilla');
export const ZouArt = logoArt('zou');
export const ShachiArt = logoArt('shachi');
export const UnagiArt = logoArt('unagi');
export const TakoArt = logoArt('tako');
