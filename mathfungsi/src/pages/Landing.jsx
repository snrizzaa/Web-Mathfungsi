import { Link } from 'react-router-dom';
import { Button, Card } from '../components/UI';
import { LEVELS } from '../lib/content/levels';

export default function Landing() {
  return (
    <div className="space-y-10">
      <section className="grid lg:grid-cols-2 gap-8 items-center">
        <div className="space-y-5">
          <span className="inline-block px-4 py-1.5 rounded-full bg-softblue-100 text-softblue-700 text-xs font-extrabold">
            Media Pembelajaran Matematika SMP Kelas VIII
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-softblue-900 leading-tight">
            MATHFUNGSI<br /><span className="text-softblue-500">Petualangan Fungsi Linear</span>
          </h1>
          <p className="text-lg font-bold text-softblue-600">Jelajahi, Pelajari, dan Kuasai Fungsi Linear!</p>
          <p className="text-softblue-700">
            Bantulah warga Kota Mathfungsi menyelesaikan berbagai permasalahan menjelang Festival Kota Cerdas.
            Empat level petualangan, dua belas sublevel, satu misi besar menantimu.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/login"><Button className="text-base">Mulai Petualangan</Button></Link>
            <Link to="/petunjuk"><Button variant="soft" className="text-base">Petunjuk Penggunaan</Button></Link>
            <Link to="/tujuan"><Button variant="ghost" className="text-base">Tujuan Pembelajaran</Button></Link>
            <Link to="/materi-publik"><Button variant="ghost" className="text-base">Materi Tanpa Login</Button></Link>
          </div>
        </div>
        <Card className="bg-gradient-to-br from-softblue-100 via-white to-emerald-50">
          <div className="grid grid-cols-2 gap-4">
            {LEVELS.map(l => (
              <div key={l.id} className={`rounded-2xl p-4 bg-gradient-to-br ${l.accent} text-white`}>
                <div className="text-3xl">{l.emoji}</div>
                <p className="font-extrabold text-sm mt-1">Level {l.id}</p>
                <p className="text-xs opacity-90 font-bold">{l.title}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-softblue-600 font-bold text-center">
            Universitas Singaperbangsa Karawang
          </p>
        </Card>
      </section>

      <section className="grid md:grid-cols-3 gap-5">
        {[
          ['📖', 'Cerita Kontekstual', 'Setiap konsep muncul dari masalah nyata warga Kota Mathfungsi.'],
          ['📊', 'Grafik Interaktif', 'Ubah persamaan dan lihat langsung tabel nilai, titik, dan garisnya.'],
          ['🏅', 'Misi & Pencapaian', 'Selesaikan misi, kumpulkan XP, dan raih badge Penyelamat Kota Mathfungsi.']
        ].map(([e, t, d]) => (
          <Card key={t}>
            <div className="text-3xl mb-2">{e}</div>
            <h3 className="font-extrabold text-softblue-800 mb-1">{t}</h3>
            <p className="text-sm text-softblue-600">{d}</p>
          </Card>
        ))}
      </section>
    </div>
  );
}