const BG = { arka:'#dbe7ff', nara:'#e6dcff', bima:'#ffe4cf', lila:'#d6f5e8', rafi:'#fff3c9', kira:'#ffdcd6' };

const Frame = ({ children, bg, size }) => (
  <svg viewBox="0 0 200 200" width={size} height={size} role="img" style={{ display:'block' }}>
    <defs><clipPath id={`c${bg}`}><rect width="200" height="200" rx="34" /></clipPath></defs>
    <g clipPath={`url(#c${bg})`}>
      <rect width="200" height="200" fill={bg} />
      <circle cx="100" cy="105" r="78" fill="#ffffff" opacity="0.55" />
      {children}
    </g>
  </svg>
);

/* Shared body builder ------------------------------------------------ */
function Body({ skin, cloth, clothDark, hair, hairBack, eye = '#2b2b3d' }) {
  return (
    <>
      {hairBack}
      {/* shoulders / clothes */}
      <path d="M42 200 C42 156 66 138 100 138 C134 138 158 156 158 200 Z" fill={cloth} />
      <path d="M100 138 C88 138 80 146 78 160 L100 172 L122 160 C120 146 112 138 100 138 Z" fill={clothDark} />
      {/* neck */}
      <path d="M88 126 h24 v18 a12 12 0 0 1 -24 0 Z" fill={skin} />
      {/* head */}
      <ellipse cx="100" cy="88" rx="40" ry="44" fill={skin} />
      {/* ears */}
      <ellipse cx="61" cy="92" rx="7" ry="10" fill={skin} />
      <ellipse cx="139" cy="92" rx="7" ry="10" fill={skin} />
      {hair}
      {/* eyes */}
      <ellipse cx="86" cy="88" rx="7" ry="9" fill="#ffffff" />
      <ellipse cx="114" cy="88" rx="7" ry="9" fill="#ffffff" />
      <circle cx="86" cy="89" r="4.6" fill={eye} />
      <circle cx="114" cy="89" r="4.6" fill={eye} />
      <circle cx="87.6" cy="87" r="1.6" fill="#fff" />
      <circle cx="115.6" cy="87" r="1.6" fill="#fff" />
      {/* brows */}
      <path d="M78 74 q8 -5 16 -1" stroke="#3a3a4d" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      <path d="M106 73 q8 -4 16 1" stroke="#3a3a4d" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      {/* nose + mouth */}
      <path d="M100 96 q3 5 -2 7" stroke="#c98f74" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <path d="M92 110 q8 7 16 0" stroke="#b4585a" strokeWidth="2.8" fill="none" strokeLinecap="round" />
      {/* blush */}
      <ellipse cx="74" cy="101" rx="7" ry="4" fill="#ffb4a2" opacity="0.55" />
      <ellipse cx="126" cy="101" rx="7" ry="4" fill="#ffb4a2" opacity="0.55" />
    </>
  );
}

export function ArkaAvatar({ size = 96 }) {
  return <Frame bg={BG.arka} size={size}><Body skin="#f6d3b8" cloth="#6a94fa" clothDark="#4a76ef"
    hair={<path d="M58 78 q4 -46 42 -46 q38 0 42 46 q-6 -20 -18 -22 q-10 8 -24 8 q-14 0 -24 -8 q-12 2 -18 22 Z" fill="#22223a" />} /></Frame>;
}
export function NaraAvatar({ size = 96 }) {
  return <Frame bg={BG.nara} size={size}><Body skin="#f8dcc2" cloth="#c7b8f5" clothDark="#a48ef0"
    hairBack={<path d="M52 100 q-6 62 12 84 h72 q18 -22 12 -84 q-14 -34 -48 -34 q-34 0 -48 34 Z" fill="#7a4a2b" />}
    hair={<><path d="M58 78 q4 -46 42 -46 q38 0 42 46 q-8 -20 -20 -22 q-8 8 -22 8 q-14 0 -22 -8 q-12 2 -20 22 Z" fill="#8b5a34" />
           <path d="M54 84 q-4 34 6 46 q-14 -4 -14 -28 q0 -14 8 -18 Z" fill="#8b5a34" />
           <path d="M146 84 q4 34 -6 46 q14 -4 14 -28 q0 -14 -8 -18 Z" fill="#8b5a34" /></>}
  /></Frame>;
}
export function BimaAvatar({ size = 96 }) {
  return (
    <Frame bg={BG.bima} size={size}>
      <Body skin="#f0c9a6" cloth="#ff9f45" clothDark="#ec8324"
        hair={
          <>
            <path d="M56 80 q0 -48 44 -48 q44 0 44 48 q-4 -16 -14 -18 q2 -10 -8 -12 q-6 6 -22 6 q-16 0 -22 -6 q-10 2 -8 12 q-10 2 -14 18 Z" fill="#1e1e30" />
            <path d="M140 62 q10 6 8 18 q-6 -8 -10 -8 Z" fill="#1e1e30" />
          </>
        } 
      />
    </Frame>
  );
}
export function LilaAvatar({ size = 96 }) {
  return <Frame bg={BG.lila} size={size}><Body skin="#f7d5b5" cloth="#7fe0b4" clothDark="#4fcf9a"
    hairBack={<path d="M50 96 q-4 70 14 88 h72 q18 -18 14 -88 q-16 -32 -50 -32 q-34 0 -50 32 Z" fill="#1b1b2e" />}
    hair={<path d="M58 78 q4 -46 42 -46 q38 0 42 46 q-8 -18 -18 -20 q-4 10 -24 10 q-20 0 -24 -10 q-10 2 -18 20 Z" fill="#242438" />}
  /></Frame>;
}
export function RafiAvatar({ size = 96 }) {
  return (
    <Frame bg={BG.rafi} size={size}>
      <Body skin="#eec9a8" cloth="#ffe9a8" clothDark="#f0d478"
        hair={<path d="M60 76 q2 -44 40 -44 q38 0 40 44 q-6 -18 -16 -20 q-8 8 -24 8 q-16 0 -24 -8 q-10 2 -16 20 Z" fill="#26263a" />} />
      {/* glasses */}
      <g stroke="#4a4a63" strokeWidth="3" fill="none">
        <rect x="74" y="79" width="24" height="20" rx="7" />
        <rect x="104" y="79" width="24" height="20" rx="7" />
        <path d="M98 88 h6" />
        <path d="M74 86 l-10 -4" /><path d="M128 86 l10 -4" />
      </g>
    </Frame>
  );
}
export function KiraAvatar({ size = 96 }) {
  return (
    <Frame bg={BG.kira} size={size}>
      <Body skin="#f9dcc0" cloth="#ffb4a2" clothDark="#f4907a"
        hairBack={<><path d="M62 66 q40 -34 78 -6 q6 26 2 46 q-8 -30 -40 -32 q-28 2 -40 32 q-4 -22 0 -40 Z" fill="#33243a" />
                  <ellipse cx="152" cy="70" rx="16" ry="20" fill="#33243a" /><ellipse cx="166" cy="86" rx="12" ry="16" fill="#33243a" /></>}
        hair={<path d="M58 78 q4 -46 42 -46 q38 0 42 46 q-8 -20 -18 -22 q-8 8 -24 8 q-16 0 -24 -8 q-10 2 -18 22 Z" fill="#3d2b46" />}
      />
      {/* small book */}
      <g transform="rotate(-10 40 168)">
        <rect x="24" y="152" width="34" height="26" rx="4" fill="#fff" stroke="#e3b7ae" strokeWidth="2" />
        <path d="M41 152 v26" stroke="#e3b7ae" strokeWidth="2" />
      </g>
    </Frame>
  );
}

export const AVATARS = [
  { key:'arka', name:'Arka', Comp: ArkaAvatar, desc:'Aktif & suka menjelajah' },
  { key:'nara', name:'Nara', Comp: NaraAvatar, desc:'Ramah & suka mencatat' },
  { key:'bima', name:'Bima', Comp: BimaAvatar, desc:'Semangat & kreatif' },
  { key:'lila', name:'Lila', Comp: LilaAvatar, desc:'Cerdas & teliti' },
  { key:'rafi', name:'Rafi', Comp: RafiAvatar, desc:'Tenang & analitis' },
  { key:'kira', name:'Kira', Comp: KiraAvatar, desc:'Berani mencoba' }
];

export function Avatar({ keyName = 'arka', size = 96 }) {
  const a = AVATARS.find(x => x.key === keyName) || AVATARS[0];
  const C = a.Comp;
  return <C size={size} />;
}
