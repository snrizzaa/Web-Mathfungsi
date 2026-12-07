export const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
export const nowISO = () => new Date().toISOString();
export const fmtDate = (iso) => iso ? new Date(iso).toLocaleString('id-ID', { dateStyle:'medium', timeStyle:'short' }) : '-';
export const fmtDur = (ms) => {
  if (!ms || ms < 0) return '-';
  const s = Math.round(ms/1000), m = Math.floor(s/60), r = s % 60;
  return `${m}m ${r}s`;
};
export const normalize = (v) =>
  String(v ?? '').toLowerCase().trim()
    .replace(/\s+/g,'')
    .replace(/rp\.?/g,'')
    .replace(/\.(?=\d{3}\b)/g,'')
    .replace(',', '.');

export function hashPassword(password, salt) {
  // Catatan: hash demo untuk localStorage. Produksi WAJIB memakai Supabase Auth / bcrypt.
  let h1 = 0xdeadbeef ^ salt.length, h2 = 0x41c6ce57 ^ salt.length;
  const str = salt + '::' + password;
  for (let i = 0; i < str.length; i++) {
    const ch = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1>>>16), 2246822507) ^ Math.imul(h2 ^ (h2>>>13), 3266489909);
  h2 = Math.imul(h2 ^ (h2>>>16), 2246822507) ^ Math.imul(h1 ^ (h1>>>13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
}

export const INDICATORS = [
  'Mengidentifikasi informasi matematis',
  'Menggunakan konsep, prosedur, dan representasi',
  'Menafsirkan hasil perhitungan/tabel/grafik',
  'Menarik kesimpulan dan memberikan alasan'
];

export const TYPE_LABEL = { mc:'Pilihan Ganda', mcq:'Pilihan Ganda Kompleks', short:'Isian Singkat', essay:'Uraian' };