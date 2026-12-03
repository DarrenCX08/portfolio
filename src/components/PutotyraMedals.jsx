// Medali Ptera, Tricera, Tyranno. Koordinat mengikuti gambar referensi (dalam piksel),
// lalu diskalakan agar pas di dalam cakram medali berjari-jari 70.

const raised = (medal, width) => ({ fill: medal.relief, stroke: medal.line, strokeWidth: width, strokeLinejoin: 'round' });

// ---------- Ptera: gambar 549px, sayap dicerminkan di x = 273 ----------
const PTERA_BODY =
  'M118 193 190 125 248 80 292 44 350 46 296 122 295 178 335 212 368 185 426 222 424 242 372 232 345 258 345 300 325 322 325 355 ' +
  '312 380 275 425 238 385 228 362 228 320 208 298 208 258 188 235 180 214 208 196 246 184 258 150 238 166 150 198 118 208Z' +
  'M122 214 170 198 178 208 128 236Z';
const PTERA_EYE = 'M207 121 234 110 231 125 209 133Z';
const PTERA_WING =
  'M146 88C84 126 42 196 42 278C42 350 74 412 124 450L140 430V384C100 354 80 320 80 278C80 232 96 198 116 172L98 148Z';
const PTERA_ARM = 'M106 156 134 208 118 246 136 262 204 246';
const PTERA_LEG =
  'M96 316 132 296 138 320 192 362V436L150 464 134 448V374Z' +
  'M210 372 232 390V420L222 432V504H208V462H194V500H180V462H166V486L158 478V456L200 424V386Z';

export function PteraArt({ medal }) {
  const side = (
    <>
      <path d={PTERA_WING + PTERA_LEG} {...raised(medal, 5)} />
      <path d={PTERA_ARM} fill="none" stroke={medal.line} strokeWidth="24" strokeLinejoin="round" />
      <path d={PTERA_ARM} fill="none" stroke={medal.relief} strokeWidth="15" strokeLinejoin="round" />
    </>
  );
  return (
    <g transform="scale(.274) translate(-273 -275)">
      {side}
      <g transform="translate(546 0) scale(-1 1)">{side}</g>
      <path d={PTERA_BODY} {...raised(medal, 5)} />
      <path d={PTERA_EYE} fill={medal.disc} />
    </g>
  );
}

// ---------- Tricera: gambar 600px ----------
const TRICERA_SHAPES =
  // jumbai bergerigi
  'M233 38C300 30 352 36 396 52L384 72 424 94 446 82C474 104 498 128 515 154L494 154 506 178 526 180C544 212 556 244 562 280L544 284 546 312 566 316C566 340 562 362 556 384L538 376 516 422 528 440C502 482 470 514 430 540L396 506C428 458 456 390 456 312C456 204 372 128 256 132Z' +
  // kubah kepala
  'M264 146C362 136 438 206 438 300C438 335 430 362 418 378H324L292 306 320 292 317 266 276 286 292 232V172Z' +
  // dua tanduk
  'M58 188 92 150 242 138 276 172V228L204 268 172 210Z' +
  'M54 290 118 308 204 318 196 336 132 368 110 366 70 334Z' +
  // wajah dan paruh
  'M62 386 108 360 136 376 192 346 210 305 262 282 262 306 296 292 314 310 332 378 416 380 390 392 372 490 328 506 308 466 198 470 170 530C122 498 86 448 62 386Z';
const TRICERA_CUTS = 'M134 414 172 388 170 400 146 416 138 452 130 456ZM244 336 318 270 322 298 268 320 262 336 246 350Z';

export function TriceraArt({ medal }) {
  return (
    <g transform="scale(.2575) translate(-300 -300)">
      <path d={TRICERA_SHAPES} {...raised(medal, 5)} />
      <path d={TRICERA_CUTS} fill={medal.disc} stroke={medal.line} strokeWidth="3" />
    </g>
  );
}

// ---------- Tyranno: gambar 546px ----------
const TYRANNO_SHAPES =
  // tengkorak dan moncong
  'M146 72C176 52 212 40 250 38L340 66 362 128 370 132 306 176 284 187 330 202 356 200 418 157H440L506 210C514 240 516 280 509 322L491 332 276 260 256 276 190 250 178 216 210 232 236 214 290 232 292 220 236 202 210 219 178 207 158 150 84 126C102 104 122 86 146 72Z' +
  // leher dan rahang bawah
  'M50 172 150 200 183 308 356 463 346 508C316 518 282 521 250 515L236 465 158 400 74 403 52 346 143 334 118 260 36 234C38 212 42 190 50 172Z' +
  // ruas leher
  'M33 258 116 286 130 325 40 329ZM76 416 158 414 204 458 158 484C124 466 96 442 76 416Z' +
  // gigi
  'M283 310 306 280 343 295 296 316ZM336 334 366 298 412 313 354 346ZM397 368 430 322 481 335 402 372Z' +
  'M227 338 268 325 276 330 252 362ZM270 376 312 352 327 360 297 400ZM312 413 366 385 380 393 345 442Z';
const TYRANNO_LINES = 'M142 76 272 116 276 132 288 137 293 158M205 104 262 123 270 158 212 138ZM300 186 392 137M344 198 410 150M470 228 486 240 492 268 503 280';

export function TyrannoArt({ medal }) {
  return (
    <g transform="scale(.28) translate(-273 -275)">
      <path d={TYRANNO_SHAPES} {...raised(medal, 5)} />
      <path d={TYRANNO_LINES} fill="none" stroke={medal.disc} strokeWidth="9" strokeLinejoin="round" />
    </g>
  );
}
