import { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../lib/auth';
import * as api from '../lib/api';
import { LEVELS } from '../lib/content/levels';
import { Avatar } from '../components/Avatars';
import { Card, Progress, Badge, Button, Empty } from '../components/UI';

export default function StudentDashboard() {
  const { user } = useAuth();
  const nav = useNavigate();
  const prog = api.getProgress(user.id);

  const totalSub = LEVELS.reduce((s, l) => s + l.sublevels.length, 0);
  const doneSub = Object.values(prog.sublevels || {}).filter(x => x.status === 'done').length;
  const doneMission = Object.values(prog.missions || {}).filter(x => x.status === 'done').length;
  const percent = Math.round((doneSub + doneMission) / (totalSub + totalSub) * 100);

  const approved = user.status === 'approved';

  return (
    <div className="space-y-6">
      {!approved && (
        <Card className="border-2 border-amber-200 bg-amber-50">
          <p className="font-extrabold text-amber-800">Status akun: Menunggu persetujuan guru</p>
          <p className="text-sm text-amber-700 mt-1">
            Kamu tetap dapat membaca materi dan mengerjakan latihan. Misi dan evaluasi akan terbuka setelah guru menyetujui akunmu.
          </p>
        </Card>
      )}

      <Card className="bg-gradient-to-br from-softblue-500 to-softblue-700 text-white">
        <div className="flex flex-wrap items-center gap-5">
          <Avatar keyName={user.avatar} size={90} />
          <div className="flex-1 min-w-[200px]">
            <p className="text-xs font-extrabold opacity-80">SELAMAT DATANG, PENJELAJAH</p>
            <h1 className="text-2xl font-extrabold">{user.name}</h1>
            <p className="text-sm font-bold opacity-90">NISN {user.nisn} · Kelas {user.kelas}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <span className="px-3 py-1 rounded-full bg-white/20 text-xs font-extrabold">⭐ {user.xp || 0} XP</span>
              <span className="px-3 py-1 rounded-full bg-white/20 text-xs font-extrabold">
                {approved ? '✅ Akun disetujui' : '⏳ Menunggu persetujuan'}
              </span>
            </div>
          </div>
          <div className="w-full sm:w-52">
            <p className="text-xs font-bold mb-1 opacity-90">Kemajuan belajar {percent}%</p>
            <div className="h-3 bg-white/25 rounded-full overflow-hidden">
              <div className="h-full bg-white transition-all" style={{ width: `${percent}%` }} />
            </div>
          </div>
        </div>
      </Card>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[['Sublevel selesai', `${doneSub}/${totalSub}`, 'bg-softblue-100 text-softblue-700'],
          ['Misi selesai', `${doneMission}/${totalSub}`, 'bg-emerald-100 text-emerald-700'],
          ['Latihan dikerjakan', Object.keys(prog.practice || {}).length, 'bg-amber-100 text-amber-700'],
          ['Badge', (user.badges || []).length, 'bg-purple-100 text-purple-700']].map(([t, v, c]) => (
          <Card key={t} className={c}>
            <p className="text-xs font-extrabold opacity-80">{t}</p>
            <p className="text-3xl font-extrabold">{v}</p>
          </Card>
        ))}
      </div>

      <div>
        <h2 className="text-xl font-extrabold text-softblue-800 mb-3">Peta Petualangan</h2>
        <div className="space-y-4">
          {LEVELS.map(l => {
            const levelDone = l.sublevels.every(s => prog.sublevels?.[s.id]?.status === 'done');
            return (
              <Card key={l.id}>
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${l.accent} grid place-items-center text-2xl`}>{l.emoji}</div>
                  <div className="flex-1">
                    <p className="text-xs font-extrabold text-softblue-400">LEVEL {l.id} · {l.character}</p>
                    <h3 className="font-extrabold text-softblue-800">{l.title}</h3>
                  </div>
                  {levelDone && <Badge tone="green">Selesai</Badge>}
                </div>
                <div className="grid sm:grid-cols-3 gap-3">
                  {l.sublevels.map(s => {
                    const st = prog.sublevels?.[s.id]?.status;
                    return (
                      <button key={s.id} onClick={() => nav(`/siswa/level/${l.id}/sub/${s.id}`)}
                        className={`text-left rounded-2xl p-4 border-2 transition hover:-translate-y-0.5
                          ${st === 'done' ? 'border-emerald-200 bg-emerald-50' : 'border-softblue-100 bg-white hover:border-softblue-300'}`}>
                        <p className="text-xs font-extrabold text-softblue-400">Sublevel {s.id}</p>
                        <p className="font-extrabold text-softblue-800 text-sm mt-0.5">{s.title}</p>
                        <p className="mt-2 text-xs font-bold">
                          {st === 'done' ? '✅ Selesai' : <span className="text-softblue-500">Belum dimulai →</span>}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <Card>
          <h3 className="font-extrabold text-softblue-800 mb-2">Badge Pencapaian</h3>
          {(user.badges || []).length === 0
            ? <Empty text="Belum ada badge. Selesaikan sublevel pertamamu!" />
            : <div className="flex flex-wrap gap-2">{user.badges.map(b => <Badge key={b} tone="purple">🏅 {b}</Badge>)}</div>}
        </Card>
        <Card>
          <h3 className="font-extrabold text-softblue-800 mb-2">Akses Cepat</h3>
          <div className="flex flex-wrap gap-2">
            <Link to="/siswa/materi"><Button variant="soft">Materi</Button></Link>
            <Link to="/siswa/latihan"><Button variant="soft">Latihan</Button></Link>
            <Link to="/siswa/misi"><Button variant="soft">Misi</Button></Link>
            <Link to="/siswa/evaluasi"><Button variant="soft">Evaluasi</Button></Link>
          </div>
        </Card>
      </div>
    </div>
  );
}