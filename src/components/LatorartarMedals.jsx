// Medali Lion, Tora, dan Cheetah. Koordinatnya mengikuti gambar referensi yang
// diperbesar ke 900x900 (pusat 450,450), lalu diskalakan ke cakram berjari-jari 70.
const FIT = 'scale(.175) translate(-450 -450)';

// Semua garis tepi digambar dulu, baru bidang timbulnya, supaya bentuk yang
// bertumpuk menyatu tanpa garis sambungan.
function Raised({ shapes, medal }) {
  return (
    <>
      {shapes.map((d) => <path key={d} d={d} fill="none" stroke={medal.line} strokeWidth="11" strokeLinejoin="round" />)}
      {shapes.map((d) => <path key={d} d={d} fill={medal.relief} fillRule="evenodd" />)}
    </>
  );
}

// Cincin timbul di sekeliling titik pin.
function Boss({ x = 450, y, medal }) {
  return <circle cx={x} cy={y} r="48" fill={medal.relief} stroke={medal.line} strokeWidth="6" />;
}

// ---------- Lion: wajah singa menghadap kiri, surai bergaris di kanan ----------
const LION = [
  // lengkung surai kiri atas dan garis dahi
  'M355 92 392 85 325 210 280 235 265 265 235 282 230 272 260 220 300 195Z',
  'M123 333 199 144 250 100 310 72 375 62 392 85 355 92 290 108 226 157 158 324 201 371 186 402Z',
  // alis, mata (berlubang), dan taring pipi
  'M534 209 543 228 508 253 494 315 475 336 418 343 400 338 450 318 465 260 390 284 383 303 243 348 218 398 203 390 225 335 240 324 355 289 373 258Z',
  'M243 363 270 353 375 323 390 333 370 345 358 395 345 401 285 411 275 435 260 446 203 453 199 443 253 423 263 403 243 395Z' +
    'M273 374 321 360 316 386 273 396Z',
  'M400 338 475 336 515 333 525 345 440 458 470 500 430 490 400 455 450 383 445 378 380 398 378 388Z',
  // moncong, mulut, dan rahang bawah sampai ke pin
  'M88 445 105 425 148 406 195 398 248 383 262 403 200 421 148 438 123 480 120 493 148 525 160 522 300 516 310 502' +
    ' 375 498 380 504 358 545 365 553 425 550 439 525 403 455 435 453 495 535 495 545 470 573 368 578 415 705 400 730' +
    ' 365 735 395 813 400 820 470 826 480 845 375 838 350 770 330 738 240 735 213 685 230 628 243 625 285 680 350 675' +
    ' 353 668 313 553 205 555 230 603 213 600 168 588 148 558 128 558 100 530 83 488Z',
  // surai kanan: pita di tepi dengan empat garis zig-zag
  'M541 93 555 100 609 113 647 136 632 172 611 178 571 196 564 230 582 232 645 212 668 190 690 169 701 181 731 208' +
    ' 749 239 758 275 755 316 742 331 690 282 665 277 598 300 589 338 600 343 683 322 697 329 742 370 771 361 807 343' +
    ' 816 383 803 424 780 457 742 471 731 471 690 419 659 412 609 417 589 448 596 456 681 454 722 506 820 485 814 530' +
    ' 780 571 742 602 710 605 656 528 645 526 551 533 530 566 537 571 643 569 695 636 769 638 731 695 695 695 618 695' +
    ' 600 690 537 641 443 645 463 681 535 681 589 744 650 758 618 780 555 805 480 826 480 845A395 395 0 0 0 541 68' +
    'L480 62L516 84L498 99L504 138Z',
];

export function LionArt({ medal }) {
  return (
    <g transform={FIT}>
      <Raised shapes={LION} medal={medal} />
      <Boss x={447} y={148} medal={medal} />
      <Boss x={455} y={757} medal={medal} />
    </g>
  );
}

// ---------- Tora: wajah harimau simetris, sumbu cermin x = 450 ----------
const TORA_HALF = [
  // telinga dan garis dahi
  'M188 160 290 205 382 180 388 170 397 208 296 239 256 311 226 297 272 228 176 182 163 192 167 232 195 260 192 272 132 244 128 220Z',
  'M132 256 256 311 302 333 302 286 326 267 381 253 398 232 406 272 326 299 326 344 337 348 337 322 400 300 409 287' +
    ' 418 324 364 344 364 360 402 378 402 406 268 349 276 394 344 426 300 448 228 413 205 330Z',
  // garis pipi sampai dagu
  'M344 426 370 404 384 420 334 462 334 534 266 568 294 614 356 638 450 606 450 629 368 656 354 704 326 662 285 642' +
    ' 218 558 302 514 302 446 228 413 205 330 240 325 268 394Z',
  'M176 326 196 380 196 404 270 442 270 508 188 558 234 662 262 650 300 660 260 676 218 698 190 682 148 556 234 500 234 446 154 402Z',
  // surai samping bergerigi
  'M130 256 106 316 76 332 66 384 87 374 87 400 60 416 59 456 108 428 140 443 60 492 68 538 166 474 166 500 74 556' +
    ' 86 596 106 586 116 602 94 610 110 642 130 630 140 648 120 658 136 686 156 678 166 694 154 702 178 720 210 702' +
    ' 188 682 130 556 204 508 204 440 134 408 159 316 150 296 200 300Z',
  // dagu bawah
  'M234 660 262 648 302 670 326 700 354 730 380 698 392 735 402 740 418 718 450 718 450 825 340 795 306 706 262 677 222 696Z',
  // batang hidung
  'M404 362 429 347 430 425 405 442 405 465 431 448 431 468 405 486 405 502 431 485 431 505 400 530 450 556 450 590' +
    ' 425 585 408 563 398 570 378 558 378 440 404 425Z',
];

export function ToraArt({ medal }) {
  return (
    <g transform={FIT}>
      {/* garis tepi kedua sisi digambar dulu supaya tidak ada jahitan di tengah */}
      {[null, 'translate(900 0) scale(-1 1)'].map((mirror) => (
        <g key={String(mirror)} transform={mirror ?? undefined} fill="none" stroke={medal.line} strokeWidth="11" strokeLinejoin="round">
          {TORA_HALF.map((d) => <path key={d} d={d} />)}
        </g>
      ))}
      {[null, 'translate(900 0) scale(-1 1)'].map((mirror) => (
        <g key={String(mirror)} transform={mirror ?? undefined} fill={medal.relief}>
          {TORA_HALF.map((d) => <path key={d} d={d} />)}
        </g>
      ))}
      <Boss y={131} medal={medal} />
    </g>
  );
}

// ---------- Cheetah: kaki diagonal dan kepala cheetah menghadap kanan ----------
const CHEETAH = [
  // bintik di kiri atas
  'M133 218 190 193 203 190 215 260 180 280 168 273Z',
  'M82 320 80 310 100 250 120 250 130 298 115 308Z',
  'M130 385 173 365 225 425 145 460Z',
  // kaki besar bercakar di kiri bawah
  'M65 525 150 475 205 455 253 460 448 708 475 705 520 720 560 760 450 842 280 680 175 725 158 705 260 655 225 630' +
    ' 130 675 115 650 203 605 176 578 95 613 85 585 148 553 125 535 73 560Z',
  // garis diagonal panjang
  'M190 148 214 142 250 176 300 240 440 430 520 520 600 550 690 575 650 680 590 705 540 640 460 540 300 325 205 192Z',
  // dahi, telinga, dan moncong
  'M250 176 360 190 660 217 685 227 735 297 800 322 825 362 780 430 735 445 710 470 680 478 672 468 675 430 635 420' +
    ' 575 515 548 535 535 515 545 495 610 395 630 380 690 385 715 422 730 422 775 355 755 332 720 315 680 250 655 240' +
    ' 610 232 400 217 425 268 465 275 488 300 440 302 390 292 335 212 272 205Z',
  // mata
  'M515 235 660 245 690 300 640 350 605 360 545 495 510 520 490 475 580 345 635 342 650 315 575 320 535 265Z' +
    'M595 270 650 292 660 300 640 315 605 300Z',
  // rahang bawah
  'M460 520 510 500 548 520 575 515 600 505 620 488 645 510 643 528 668 545 686 580 572 604 648 690 600 710 540 645 462 540Z',
  // lengkung kanan bawah
  'M440 700 475 706 520 720 600 690 650 668 695 625 722 570 738 500 748 456 770 448 845 445A398 398 0 0 1 450 848L420 810Z',
];

// celah cekung pada lengkung kanan bawah
const CHEETAH_CUTS =
  'M770 490 841 479 843 495 773 503ZM760 535 825 523 823 539 760 550ZM740 585 815 573 813 588 743 598Z' +
  'M545 750 585 736 603 770 565 779ZM627 712 652 697 676 730 645 741ZM680 668 701 648 729 672 705 691Z';

export function CheetahArt({ medal }) {
  return (
    // diputar sedikit supaya kedua pin tegak lurus
    <g transform={`rotate(4) ${FIT}`}>
      <Raised shapes={CHEETAH} medal={medal} />
      <path d={CHEETAH_CUTS} fill={medal.disc} stroke={medal.line} strokeWidth="5" strokeLinejoin="round" />
      <Boss x={428} y={130} medal={medal} />
    </g>
  );
}
