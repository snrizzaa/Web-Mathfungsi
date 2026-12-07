import { Card } from '../components/UI';
import { LEVELS } from '../lib/content/levels';

export function Petunjuk() {
  const items = [
    ['Masuk ke akun', 'Gunakan NISN dan password yang diberikan guru. Pada login pertama, tunggu persetujuan guru.'],
    ['Memilih avatar', 'Buka menu Profil Saya, pilih salah satu dari enam avatar, lalu simpan.'],
    ['Membaca materi', 'Materi dan latihan dapat dibuka tanpa login melalui menu Materi.'],
    ['Mengerjakan latihan', 'Latihan bisa diulang berkali-kali. Setiap soal memiliki pembahasan.'],
    ['Mengakses misi', 'Misi terbuka jika guru telah membukanya dan akunmu sudah disetujui.'],
    ['Mengerjakan evaluasi', 'Evaluasi dibuka guru sesuai jadwal. Perhatikan durasi dan batas percobaan.'],
    ['Melihat progress', 'Buka Riwayat Belajar untuk melihat capaian, nilai, dan XP.']
  ];
  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <h1 className="text-3xl font-extrabold text-softblue-900">Petunjuk Penggunaan</h1>
      {items.map(([t, d]) => (
        <Card key={t}><h3 className="font-extrabold text-softblue-800 mb-1">{t}</h3><p className="text-sm text-softblue-600">{d}</p></Card>
      ))}
    </div>
  );
}

export function Tujuan() {
  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <h1 className="text-3xl font-extrabold text-softblue-900">Tujuan Pembelajaran</h1>
      {LEVELS.map(l => (
        <Card key={l.id}>
          <div className="flex items-center gap-3 mb-2">
            <span className="text-2xl">{l.emoji}</span>
            <div>
              <p className="text-xs font-extrabold text-softblue-400">LEVEL {l.id}</p>
              <h3 className="font-extrabold text-softblue-800">{l.title}</h3>
            </div>
          </div>
          <p className="text-sm text-softblue-600 mb-3">{l.goal}</p>
          <ul className="space-y-1.5">
            {l.sublevels.map(s => (
              <li key={s.id} className="text-sm text-softblue-700">
                <b>{s.id}</b> {s.title} — <span className="text-softblue-500">{s.objective}</span>
              </li>
            ))}
          </ul>
        </Card>
      ))}
    </div>
  );
}