// Medali Kujaku dan Condor. Koordinat mengikuti gambar referensi (dalam piksel),
// lalu diskalakan agar pas di dalam cakram medali berjari-jari 70.

// ---------- Kujaku: gambar 894px, sumbu cermin x = 447 ----------
const KUJAKU_FEATHERS =
  'M449 70 375 138C385 175 395 195 392 215C390 260 338 260 337 210C335 180 345 165 347 152C328 130 330 105 352 86' +
  'C320 92 270 112 232 140C215 230 270 285 293 366C230 300 185 255 183 183C150 215 105 280 95 320' +
  'C80 390 110 440 200 470C240 485 270 505 290 528C200 490 100 470 73 405C75 520 120 610 170 615' +
  'C200 610 240 605 288 628C250 615 220 625 180 642C140 655 95 590 76 525C85 575 105 625 135 660' +
  'C160 700 190 740 235 765C280 785 290 725 330 728C370 732 372 775 310 800C350 818 400 826 449 826Z';

// lekukan gelap kecil di sayap
const KUJAKU_CUTS =
  'M285 145C265 170 255 185 262 200C270 215 290 215 298 232C290 200 283 175 285 145Z' +
  'M147 308C135 340 140 370 160 388C180 400 215 395 228 424C220 370 180 345 147 308Z' +
  'M125 523C130 560 150 585 178 590C200 590 215 575 237 578C200 540 170 535 125 523Z' +
  'M135 660C185 645 250 655 305 690C250 668 190 665 135 660Z' +
  'M208 695C225 720 240 720 258 710C275 695 290 690 308 692C270 675 240 680 208 695Z';

const KUJAKU_CREST =
  'M447 200 483 240 466 298C485 300 492 290 498 262C515 275 528 285 524 300C520 320 510 335 500 352' +
  'C495 340 500 325 503 312C480 300 462 320 465 335C467 350 480 355 478 360C475 380 460 400 447 427' +
  'C434 400 419 380 416 360C414 355 427 350 429 335C432 320 414 300 391 312C394 325 399 340 394 352' +
  'C384 335 374 320 370 300C366 285 379 275 396 262C402 290 409 300 428 298L411 240Z';

const KUJAKU_FLAME =
  'M408 408 447 455 488 408C491 450 505 475 535 475C560 478 585 460 604 437C585 480 565 520 535 535' +
  'C510 550 510 575 535 585C550 590 570 588 584 582C570 605 555 615 540 622C525 635 535 653 565 653' +
  'C550 675 525 680 510 690C500 700 490 715 486 723C470 708 424 708 408 723C405 715 395 700 385 690' +
  'C370 680 345 675 330 653C360 653 370 635 355 622C340 615 325 605 311 582C325 588 345 590 360 585' +
  'C385 575 385 550 360 535C330 520 310 480 291 437C310 460 335 478 360 475C390 475 405 450 408 408Z';

export function KujakuArt({ medal }) {
  const feathers = (
    <>
      <path d={KUJAKU_FEATHERS} fill={medal.relief} stroke={medal.line} strokeWidth="5" strokeLinejoin="round" />
      <path d={KUJAKU_CUTS} fill={medal.disc} stroke={medal.line} strokeWidth="3" />
    </>
  );
  return (
    <g transform="scale(.176) translate(-447 -447)">
      {feathers}
      <g transform="translate(894 0) scale(-1 1)">{feathers}</g>
      <path d={KUJAKU_CREST + KUJAKU_FLAME} fill={medal.disc} stroke={medal.line} strokeWidth="4" strokeLinejoin="round" />
    </g>
  );
}

// ---------- Condor: gambar 447px, sumbu cermin x = 222 ----------
const CONDOR_HALF = [
  // tiga bulu sayap
  'M46 170 68 148 92 222 132 246 56 252Z',
  'M76 124 104 100 126 196 158 228 104 226Z',
  'M122 94 156 92 170 156 194 182 188 222 142 190Z',
  // kaki dan cakar melengkung
  'M196 262C160 284 112 258 60 276C58 322 84 356 128 366C102 338 94 316 106 298C132 308 144 334 136 358C170 350 182 322 168 300C182 306 198 298 208 282Z',
];
const CONDOR_HOOKS = 'M74 292C76 318 92 336 112 342M160 322C186 326 196 350 184 372C180 358 174 352 164 352';
const CONDOR_BODY = 'M186 158 258 168 250 228 276 262 244 272 222 342 200 272 168 262 194 228Z';
const CONDOR_HEAD = 'M180 160C172 128 188 100 220 96C248 92 270 104 278 118L298 130C304 144 296 156 284 164L276 144 246 142 236 156 262 174 224 186Z';
const CONDOR_GROOVES = 'M232 116 258 122M186 178 222 214 258 184M222 214V268M200 244H244';

export function CondorArt({ medal }) {
  const raised = { fill: medal.relief, stroke: medal.line, strokeWidth: 6, strokeLinejoin: 'round' };
  const half = (
    <>
      {CONDOR_HALF.map((d) => <path key={d} d={d} {...raised} />)}
      <path d={CONDOR_HOOKS} fill="none" stroke={medal.line} strokeWidth="7" strokeLinecap="round" />
    </>
  );
  return (
    <g transform="scale(.368) translate(-222 -222)">
      {half}
      <g transform="translate(444 0) scale(-1 1)">{half}</g>
      <path d={CONDOR_BODY} {...raised} />
      <path d={CONDOR_HEAD} {...raised} />
      <path d={CONDOR_GROOVES} fill="none" stroke={medal.line} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}
