import React from 'react';

/*
 * Drawn graphics for the "Rysunek" pass. Every picture is decoration: no text, hidden from
 * screen readers, drawn with the same pen as the sticker cards (ink outline, flat fills,
 * one orange detail). Shapes take their look from classes in styles/rysunek.css:
 *   a-l line · a-d dashed line · a-w white · a-p grey · a-k ink · a-o orange
 *   a-lw white line · a-wn white, no outline · a-n ink, no outline
 */

const Win = ({ x, y, w, h, children }) => (
  <g>
    <rect className="a-w" x={x} y={y} width={w} height={h} rx="8" />
    <path className="a-l" d={`M${x} ${y + 16}H${x + w}`} />
    <circle className="a-n" cx={x + 10} cy={y + 8} r="2.2" />
    <circle className="a-n" cx={x + 18} cy={y + 8} r="2.2" />
    <circle className="a-n" cx={x + 26} cy={y + 8} r="2.2" />
    {children}
  </g>
);

const SPARK = 'M0 -10Q1.5 -1.5 10 0Q1.5 1.5 0 10Q-1.5 1.5 -10 0Q-1.5 -1.5 0 -10Z';
const Spark = ({ x, y, s = 1, tone = 'a-o' }) => <path className={tone} d={SPARK} transform={`translate(${x} ${y}) scale(${s})`} />;

const pictures = {
  // a new site: a page with a fresh block being set in place
  new: (
    <>
      <Win x={18} y={18} w={106} h={80}>
        <rect className="a-k" x="28" y="42" width="30" height="6" rx="3" />
        <rect className="a-o" x="94" y="40" width="22" height="10" rx="5" />
        <rect className="a-k" x="28" y="58" width="46" height="30" rx="5" />
        <path className="a-l" d="M84 62H114M84 71H106" />
        <rect className="a-p" x="84" y="78" width="30" height="10" rx="4" />
      </Win>
      <g transform="rotate(7 126 92)">
        <rect className="a-w" x="100" y="76" width="50" height="32" rx="7" />
        <path className="a-l" d="M110 88H140M110 97H130" />
      </g>
      <circle className="a-k" cx="138" cy="30" r="13" />
      <path className="a-lw" d="M138 23V37M131 30H145" />
      <path className="a-w" d="M0 0V17L5 13L8.5 20L11.5 18.5L8 12H14Z" transform="translate(88 96)" />
    </>
  ),
  // a repair: a cracked page, patched
  repair: (
    <>
      <Win x={16} y={20} w={104} h={78}>
        <path className="a-l" d="M26 48H48M26 57H42" />
        <rect className="a-p" x="26" y="68" width="24" height="20" rx="4" />
        <rect className="a-k" x="82" y="46" width="28" height="20" rx="4" />
        <path className="a-l" d="M82 78H110M82 87H100" />
        <path className="a-l" d="M68 36L60 52L72 62L62 78L70 98" />
      </Win>
      <g transform="rotate(-26 66 64)">
        <rect className="a-o" x="42" y="55" width="48" height="18" rx="9" />
        <rect className="a-w" x="58" y="55" width="16" height="18" />
        <circle className="a-n" cx="63" cy="61" r="1.4" />
        <circle className="a-n" cx="69" cy="61" r="1.4" />
        <circle className="a-n" cx="63" cy="67" r="1.4" />
        <circle className="a-n" cx="69" cy="67" r="1.4" />
      </g>
      <path className="a-w" d="M-5 24a5 5 0 0 0 10 0V-8a12 12 0 0 0 6 -19l-6 7h-10l-6 -7a12 12 0 0 0 6 19Z" transform="translate(128 82) rotate(38)" />
    </>
  ),
  // a refresh: the old page behind, the new one in front
  refresh: (
    <>
      <g transform="rotate(-7 58 60)">
        <rect className="a-p a-dash" x="14" y="24" width="88" height="66" rx="8" />
        <path className="a-d" d="M26 42H70M26 54H58M26 66H64" />
      </g>
      <Win x={50} y={34} w={94} h={70}>
        <rect className="a-k" x="60" y="60" width="38" height="24" rx="5" />
        <rect className="a-o" x="108" y="60" width="26" height="10" rx="5" />
        <path className="a-l" d="M108 80H134M108 89H124M60 94H98" />
      </Win>
      <Spark x={34} y={18} s={0.95} />
      <Spark x={136} y={20} s={0.7} tone="a-w" />
      <Spark x={24} y={104} s={0.6} tone="a-k" />
    </>
  ),
  // care: a page with a pulse and a guard in front of it
  care: (
    <>
      <Win x={16} y={18} w={104} h={74}>
        <path className="a-l" d="M26 44H58" />
        <path className="a-l" d="M26 68H46L52 54L60 80L67 62L71 68H110" />
      </Win>
      <circle className="a-o" cx="108" cy="26" r="4" />
      <path className="a-k" d="M116 50L144 59V80C144 97 131 107 116 113C101 107 88 97 88 80V59Z" />
      <path className="a-lw" d="M104 81L113 90L129 72" />
    </>
  ),
  // step 1: a conversation and a clear answer
  talk: (
    <>
      <path className="a-w" d="M28 20H92A10 10 0 0 1 102 30V58A10 10 0 0 1 92 68H52L38 82V68H28A10 10 0 0 1 18 58V30A10 10 0 0 1 28 20Z" />
      <path className="a-l" d="M32 36H88M32 48H70" />
      <path className="a-k" d="M82 56H132A10 10 0 0 1 142 66V86A10 10 0 0 1 132 96H126V108L114 96H82A10 10 0 0 1 72 86V66A10 10 0 0 1 82 56Z" />
      <circle className="a-wn" cx="92" cy="76" r="3.5" />
      <circle className="a-wn" cx="107" cy="76" r="3.5" />
      <circle className="a-wn" cx="122" cy="76" r="3.5" />
      <circle className="a-o" cx="128" cy="28" r="13" />
      <path className="a-l" d="M121 28L126 33L135 23" />
    </>
  ),
  // step 2: the page drawn before it is built
  sketch: (
    <>
      <rect className="a-w" x="24" y="14" width="84" height="94" rx="8" />
      <rect className="a-p" x="34" y="24" width="64" height="26" rx="4" />
      <path className="a-l" d="M36 26L96 48M96 26L36 48" />
      <path className="a-l" d="M34 60H98M34 70H78" />
      <rect className="a-l" x="34" y="80" width="28" height="18" rx="4" />
      <rect className="a-l" x="70" y="80" width="28" height="18" rx="4" />
      <g transform="translate(124 66) rotate(32)">
        <rect className="a-k" x="-7" y="-44" width="14" height="10" rx="3" />
        <rect className="a-o" x="-7" y="-34" width="14" height="52" />
        <path className="a-w" d="M-7 18L0 34L7 18Z" />
        <path className="a-n" d="M-2.6 28L0 34L2.6 28Z" />
      </g>
    </>
  ),
  // step 3: the build, most of the way there
  build: (
    <>
      <Win x={18} y={16} w={124} h={88}>
        <path className="a-l" d="M56 46L42 58L56 70M104 46L118 58L104 70M88 42L72 74" />
        <rect className="a-p" x="30" y="84" width="100" height="10" rx="5" />
        <rect className="a-o" x="30" y="84" width="66" height="10" rx="5" />
      </Win>
    </>
  ),
  // step 4: launch
  launch: (
    <>
      <path className="a-d" d="M22 104L44 82M40 112L56 96" />
      <g transform="translate(86 58) rotate(42)">
        <path className="a-k" d="M-12 6L-25 26L-12 21Z" />
        <path className="a-k" d="M12 6L25 26L12 21Z" />
        <path className="a-o" d="M-7 22Q0 50 7 22Z" />
        <path className="a-w" d="M0 -42C16 -26 18 -2 12 22H-12C-18 -2 -16 -26 0 -42Z" />
        <circle className="a-p" cx="0" cy="-10" r="7" />
      </g>
      <Spark x={134} y={92} s={0.8} tone="a-w" />
      <Spark x={30} y={30} s={0.7} tone="a-k" />
      <Spark x={142} y={24} s={0.55} />
    </>
  ),
  // questions
  question: (
    <>
      <path className="a-w" d="M34 16H118A12 12 0 0 1 130 28V72A12 12 0 0 1 118 84H72L54 102V84H34A12 12 0 0 1 22 72V28A12 12 0 0 1 34 16Z" />
      <path className="a-l a-fat" d="M63 42A13 13 0 1 1 83 53C78 56 76 59 76 65" />
      <circle className="a-n" cx="76" cy="75" r="4.2" />
      <circle className="a-k" cx="136" cy="26" r="10" />
      <circle className="a-o" cx="142" cy="100" r="7" />
      <circle className="a-w" cx="122" cy="106" r="4" />
    </>
  ),
  // contact: the message on its way
  send: (
    <>
      <path className="a-d" d="M12 98C28 112 50 110 64 92" />
      <path className="a-w" d="M22 56L142 16L100 104L78 72Z" />
      <path className="a-k" d="M78 72L84 100L96 82Z" />
      <path className="a-l" d="M78 72L142 16" />
      <Spark x={34} y={26} s={0.7} />
      <Spark x={136} y={100} s={0.55} tone="a-k" />
    </>
  ),
};

const Art = ({ name, className = '' }) => (
  <span className={`art art--${name}${className ? ` ${className}` : ''}`} aria-hidden="true">
    <svg viewBox="0 0 160 120" focusable="false">{pictures[name]}</svg>
  </span>
);

/* A star-burst seal, used loose on the page as a sticker. */
const BURST = Array.from({ length: 24 }, (_, i) => {
  const r = i % 2 === 0 ? 46 : 36;
  const a = (i * Math.PI) / 12;
  return `${i === 0 ? 'M' : 'L'}${(50 + r * Math.sin(a)).toFixed(1)} ${(50 - r * Math.cos(a)).toFixed(1)}`;
}).join('') + 'Z';

export const Burst = ({ className = '' }) => (
  <svg className={`burst${className ? ` ${className}` : ''}`} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
    <path className="burst__body" d={BURST} />
    <path className="burst__mark" d="M34 51L45 62L67 39" />
  </svg>
);

export const Squiggle = ({ className = '' }) => (
  <svg className={`squiggle${className ? ` ${className}` : ''}`} viewBox="0 0 120 60" aria-hidden="true" focusable="false">
    <path d="M6 40C22 8 38 54 54 30S84 6 96 26" />
    <path d="M86 12L98 27L80 32" />
  </svg>
);

export default Art;
