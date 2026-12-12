// src/components/avatars/StudentAvatars.tsx
import React from 'react';

export type AvatarCode = 'arka' | 'nara' | 'bima' | 'lila' | 'rafi' | 'kira';

interface AvatarProps {
  size?: number;
  className?: string;
}

const BaseFrame: React.FC<{ bg: string; ring: string; size: number; className?: string; children: React.ReactNode }> = ({
  bg,
  ring,
  size,
  className = '',
  children,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`rounded-2xl shadow-sm ${className}`}
  >
    <rect width="120" height="120" rx="24" fill={bg} />
    <circle cx="60" cy="62" r="46" fill={ring} opacity="0.55" />
    {children}
  </svg>
);

// 1. ARKA: Hoodie biru pastel, rambut hitam bertekstur, ekspresi percaya diri
export const ArkaAvatar: React.FC<AvatarProps> = ({ size = 80, className }) => (
  <BaseFrame bg="#E0F2FE" ring="#BAE6FD" size={size} className={className}>
    {/* Badan & Hoodie Biru */}
    <path d="M24 114C26 92 40 84 60 84C80 84 94 92 96 114H24Z" fill="#3B82F6" />
    <path d="M44 86L60 98L76 86" stroke="#93C5FD" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    <line x1="53" y1="95" x2="53" y2="108" stroke="#EFF6FF" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="67" y1="95" x2="67" y2="108" stroke="#EFF6FF" strokeWidth="2.5" strokeLinecap="round" />
    {/* Leher & Wajah */}
    <rect x="53" y="72" width="14" height="14" rx="6" fill="#FDE2CE" />
    <path d="M38 52C38 38 48 30 60 30C72 30 82 38 82 52C82 67 72 77 60 77C48 77 38 67 38 52Z" fill="#FFE8D6" />
    {/* Mata Anime Ekspresif */}
    <ellipse cx="50" cy="54" rx="3.8" ry="4.8" fill="#1E293B" />
    <circle cx="48.8" cy="52.3" r="1.4" fill="#FFFFFF" />
    <ellipse cx="70" cy="54" rx="3.8" ry="4.8" fill="#1E293B" />
    <circle cx="68.8" cy="52.3" r="1.4" fill="#FFFFFF" />
    {/* Alis & Senyum Ceria */}
    <path d="M44 46C47 44 52 44 54 46" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
    <path d="M66 46C68 44 73 44 76 46" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
    <path d="M54 64C57 68 63 68 66 64" stroke="#E11D48" strokeWidth="2.2" strokeLinecap="round" />
    {/* Rambut Hitam Pendek Bertekstur */}
    <path
      d="M35 50C34 32 46 21 61 21C76 21 86 32 85 50C83 41 78 36 72 35C69 40 64 42 59 41C55 37 50 36 45 41C41 42 37 45 35 50Z"
      fill="#1E293B"
    />
  </BaseFrame>
);

// 2. NARA: Cardigan ungu pastel, rambut cokelat bergelombang, buku catatan
export const NaraAvatar: React.FC<AvatarProps> = ({ size = 80, className }) => (
  <BaseFrame bg="#F3E8FF" ring="#E9D5FF" size={size} className={className}>
    {/* Rambut Belakang Bergelombang */}
    <path d="M31 52C29 74 33 88 40 94H80C87 88 91 74 89 52C89 32 76 21 60 21C44 21 31 32 31 52Z" fill="#6D4C41" />
    {/* Cardigan Ungu */}
    <path d="M25 114C27 92 41 84 60 84C79 84 93 92 95 114H25Z" fill="#A855F7" />
    <path d="M50 84L60 102L70 84" fill="#FAF5FF" />
    {/* Wajah */}
    <rect x="54" y="72" width="12" height="14" rx="5" fill="#FDE2CE" />
    <path d="M39 53C39 39 48 31 60 31C72 31 81 39 81 53C81 67 72 76 60 76C48 76 39 67 39 53Z" fill="#FFE8D6" />
    {/* Mata & Pipi */}
    <ellipse cx="50" cy="54" rx="3.8" ry="4.8" fill="#3E2723" />
    <circle cx="48.8" cy="52.3" r="1.4" fill="#FFFFFF" />
    <ellipse cx="70" cy="54" rx="3.8" ry="4.8" fill="#3E2723" />
    <circle cx="68.8" cy="52.3" r="1.4" fill="#FFFFFF" />
    <circle cx="44" cy="60" r="3" fill="#FDA4AF" opacity="0.5" />
    <circle cx="76" cy="60" r="3" fill="#FDA4AF" opacity="0.5" />
    <path d="M55 64C58 67 62 67 65 64" stroke="#E11D48" strokeWidth="2.2" strokeLinecap="round" />
    {/* Poni Cokelat */}
    <path d="M38 48C41 33 50 26 60 26C70 26 79 33 82 48C75 41 67 39 60 42C53 39 45 41 38 48Z" fill="#5D4037" />
    {/* Buku Catatan Kecil */}
    <rect x="68" y="92" width="22" height="18" rx="3" fill="#FDE047" stroke="#CA8A04" strokeWidth="1.5" />
    <line x1="73" y1="98" x2="85" y2="98" stroke="#854D0E" strokeWidth="1.5" />
    <line x1="73" y1="103" x2="82" y2="103" stroke="#854D0E" strokeWidth="1.5" />
  </BaseFrame>
);

// 3. BIMA: Jaket oranye pastel, rambut hitam sedikit berantakan, kreatif
export const BimaAvatar: React.FC<AvatarProps> = ({ size = 80, className }) => (
  <BaseFrame bg="#FFEDD5" ring="#FED7AA" size={size} className={className}>
    <path d="M24 114C26 92 40 84 60 84C80 84 94 92 96 114H24Z" fill="#FB923C" />
    <rect x="52" y="84" width="16" height="30" fill="#FFF7ED" />
    <rect x="53" y="72" width="14" height="14" rx="6" fill="#FDE2CE" />
    <path d="M38 53C38 39 48 31 60 31C72 31 82 39 82 53C82 67 72 77 60 77C48 77 38 67 38 53Z" fill="#FFE8D6" />
    <ellipse cx="50" cy="54" rx="3.8" ry="4.8" fill="#1E293B" />
    <circle cx="48.8" cy="52.3" r="1.4" fill="#FFFFFF" />
    <ellipse cx="70" cy="54" rx="3.8" ry="4.8" fill="#1E293B" />
    <circle cx="68.8" cy="52.3" r="1.4" fill="#FFFFFF" />
    <path d="M53 63C57 69 63 69 67 63Z" fill="#FB7185" />
    {/* Rambut Berantakan Dinamis */}
    <path
      d="M34 50L31 39L39 36L43 24L54 27L62 19L69 27L80 25L82 36L88 42L84 51C79 41 70 38 60 40C50 38 40 41 34 50Z"
      fill="#0F172A"
    />
  </BaseFrame>
);

// 4. LILA: Sweater mint, rambut sebahu, membawa tablet grafik
export const LilaAvatar: React.FC<AvatarProps> = ({ size = 80, className }) => (
  <BaseFrame bg="#CCFBF1" ring="#99F6E4" size={size} className={className}>
    <path d="M33 50C32 68 35 80 41 85H79C85 80 88 68 87 50C87 32 75 22 60 22C45 22 33 32 33 50Z" fill="#1E293B" />
    <path d="M25 114C27 92 41 84 60 84C79 84 93 92 95 114H25Z" fill="#2DD4BF" />
    <rect x="54" y="72" width="12" height="14" rx="5" fill="#FDE2CE" />
    <path d="M39 53C39 39 48 31 60 31C72 31 81 39 81 53C81 67 72 76 60 76C48 76 39 67 39 53Z" fill="#FFE8D6" />
    <ellipse cx="50" cy="54" rx="3.8" ry="4.8" fill="#0F172A" />
    <circle cx="48.8" cy="52.3" r="1.4" fill="#FFFFFF" />
    <ellipse cx="70" cy="54" rx="3.8" ry="4.8" fill="#0F172A" />
    <circle cx="68.8" cy="52.3" r="1.4" fill="#FFFFFF" />
    <path d="M55 64C58 66.5 62 66.5 65 64" stroke="#E11D48" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M38 48C41 33 50 26 60 26C70 26 79 33 82 48C74 40 65 39 60 41C53 39 44 40 38 48Z" fill="#0F172A" />
    {/* Tablet dengan Grafik Garis */}
    <rect x="34" y="91" width="28" height="20" rx="4" fill="#334155" />
    <rect x="37" y="94" width="22" height="14" rx="2" fill="#ECFEFF" />
    <polyline points="40,105 47,100 56,96" stroke="#0D9488" strokeWidth="2" strokeLinecap="round" />
  </BaseFrame>
);

// 5. RAFI: Sweater kuning pastel, rambut rapi, kacamata analitis
export const RafiAvatar: React.FC<AvatarProps> = ({ size = 80, className }) => (
  <BaseFrame bg="#FEF9C3" ring="#FEF08A" size={size} className={className}>
    <path d="M24 114C26 92 40 84 60 84C80 84 94 92 96 114H24Z" fill="#FACC15" />
    <path d="M52 84L60 94L68 84" fill="#FFFFFF" />
    <rect x="53" y="72" width="14" height="14" rx="6" fill="#FDE2CE" />
    <path d="M38 53C38 39 48 31 60 31C72 31 82 39 82 53C82 67 72 77 60 77C48 77 38 67 38 53Z" fill="#FFE8D6" />
    <ellipse cx="50" cy="54" rx="3.4" ry="4.4" fill="#1E293B" />
    <ellipse cx="70" cy="54" rx="3.4" ry="4.4" fill="#1E293B" />
    {/* Kacamata */}
    <rect x="42" y="48" width="15" height="12" rx="3.5" stroke="#334155" strokeWidth="2.2" fill="#FFFFFF" fillOpacity="0.2" />
    <rect x="63" y="48" width="15" height="12" rx="3.5" stroke="#334155" strokeWidth="2.2" fill="#FFFFFF" fillOpacity="0.2" />
    <line x1="57" y1="53" x2="63" y2="53" stroke="#334155" strokeWidth="2.2" />
    <path d="M55 65C58 67 62 67 65 65" stroke="#BE123C" strokeWidth="2" strokeLinecap="round" />
    {/* Rambut Rapi */}
    <path d="M37 49C37 32 47 23 60 23C73 23 83 32 83 49C76 39 67 36 60 38C52 36 43 39 37 49Z" fill="#1E293B" />
  </BaseFrame>
);

// 6. KIRA: Jaket coral, rambut kuncir samping, peta petualangan kecil
export const KiraAvatar: React.FC<AvatarProps> = ({ size = 80, className }) => (
  <BaseFrame bg="#FFE4E6" ring="#FECDD3" size={size} className={className}>
    {/* Kuncir Rambut */}
    <circle cx="84" cy="36" r="10" fill="#312E81" />
    <path d="M25 114C27 92 41 84 60 84C79 84 93 92 95 114H25Z" fill="#FB7185" />
    <rect x="54" y="72" width="12" height="14" rx="5" fill="#FDE2CE" />
    <path d="M39 53C39 39 48 31 60 31C72 31 81 39 81 53C81 67 72 76 60 76C48 76 39 67 39 53Z" fill="#FFE8D6" />
    <ellipse cx="50" cy="54" rx="3.8" ry="4.8" fill="#1E1B4B" />
    <circle cx="48.8" cy="52.3" r="1.4" fill="#FFFFFF" />
    <ellipse cx="70" cy="54" rx="3.8" ry="4.8" fill="#1E1B4B" />
    <circle cx="68.8" cy="52.3" r="1.4" fill="#FFFFFF" />
    <path d="M54 63C57 67 63 67 66 63" stroke="#E11D48" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M38 49C40 32 49 24 60 24C71 24 80 32 82 49C74 40 66 38 60 41C53 38 45 40 38 49Z" fill="#312E81" />
    {/* Peta Kecil */}
    <polygon points="66,94 74,91 82,94 90,91 90,108 82,111 74,108 66,111" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
    <path d="M70 103C74 99 80 102 86 96" stroke="#EF4444" strokeWidth="1.5" strokeDasharray="2 2" />
  </BaseFrame>
);

export const AVATAR_LIST: { code: AvatarCode; name: string; trait: string; Component: React.FC<AvatarProps> }[] = [
  { code: 'arka', name: 'Arka', trait: 'Penjelajah Aktif', Component: ArkaAvatar },
  { code: 'nara', name: 'Nara', trait: 'Pencatat Teliti', Component: NaraAvatar },
  { code: 'bima', name: 'Bima', trait: 'Pemikir Kreatif', Component: BimaAvatar },
  { code: 'lila', name: 'Lila', trait: 'Analis Grafik', Component: LilaAvatar },
  { code: 'rafi', name: 'Rafi', trait: 'Ahli Strategi', Component: RafiAvatar },
  { code: 'kira', name: 'Kira', trait: 'Navigasi Handal', Component: KiraAvatar },
];