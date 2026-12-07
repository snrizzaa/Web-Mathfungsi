import { Link } from 'react-router-dom';
import { LEVELS } from '../lib/content/levels';
import { Card, Badge, Empty } from '../components/UI';
import { useAuth } from '../lib/auth';
import * as api from '../lib/api';

export function MateriList({ publicMode = false }) {
  return (
    <div className="max-w-4xl mx-auto space-y-4">
      <h1 className="text-2xl font-extrabold text-softblue-900">Materi Pembelajaran</h1>
      {!publicMode && <p className="text-sm text-softblue-600 font-semibold">Materi dapat dibaca berulang kali tanpa batas.</p>}
      {LEVELS.map(l => (
        <Card key={l.id}>
          <div className="flex items-center gap-3 mb-3">
            <span className="text-2xl">{l.emoji}</span>
            <div>
              <p className="text-xs font-extrabold text-softblue-400">LEVEL {l.id}</p>
              <h3 className="font-extrabold text-softblue-800">{l.title}</h3>
            </div>
          </div>
          <div className="grid sm:grid-cols-3 gap-3">
            {l.sublevels.map(s => (
              <Link key={s.id} to={publicMode ? `/materi/${l.id}/${s.id}` : `/siswa/level/${l.id}/sub/${s.id}`}
                className="rounded-2xl border-2 border-softblue-100 p-4 hover:border-softblue-300 transition">
                <p className="text-xs font-extrabold text-softblue-400">Sublevel {s.id}</p>
                <p className="font-extrabold text-softblue-800 text-sm">{s.title}</p>
              </Link>
            ))}
          </div>
        </Card>
      ))}
    </div>
  );
}

export function LatihanList() {
  return (
    <div className="max-w-4xl mx-auto space-y-4">
      <h1 className="text-2xl font-extrabold text-softblue-900">Latihan</h1>
      <p className="text-sm text-softblue-600 font-semibold">Pilih sublevel untuk mengerjakan latihan beserta pembahasannya.</p>
      {LEVELS.map(l => (
        <Card key={l.id}>
          <h3 className="font-extrabold text-softblue-800 mb-3">{l.emoji} Level {l.id} — {l.title}</h3>
          <div className="grid sm:grid-cols-3 gap-3">
            {l.sublevels.map(s => (
              <Link key={s.id} to={`/siswa/level/${l.id}/sub/${s.id}`} className="rounded-2xl bg-softblue-50 p-4 hover:bg-softblue-100 transition">
                <p className="text-xs font-extrabold text-softblue-400">Sublevel {s.id}</p>
                <p className="font-extrabold text-softblue-800 text-sm">{s.title}</p>
                <p className="text-xs text-softblue-500 font-bold mt-1">{api.questionsForSublevel(s.id).length} soal</p>
              </Link>
            ))}
          </div>
        </Card>
      ))}
    </div>
  );
}

export function MisiList() {
  const { user } = useAuth();
  const prog = api.getProgress(user.id);
  const approved = user.status === 'approved';

  return (
    <div className="max-w-4xl mx-auto space-y-4">
      <h1 className="text-2xl font-extrabold text-softblue-900">Misi</h1>
      {!approved && <p className="text-sm font-bold text-amber-700 bg-amber-50 rounded-2xl px-4 py-3">Akunmu belum disetujui guru. Misi belum dapat dibuka.</p>}
      {LEVELS.map(l => (
        <Card key={l.id}>
          <h3 className="font-extrabold text-softblue-800 mb-3">{l.emoji} Level {l.id} — {l.title}</h3>
          <div className="grid sm:grid-cols-3 gap-3">
            {l.sublevels.map(s => {
              const open = api.isOpen(`mission:${s.id}`);
              const done = prog.missions?.[s.id]?.status === 'done';
              return (
                <Link key={s.id} to={`/siswa/level/${l.id}/sub/${s.id}`}
                  className={`rounded-2xl p-4 border-2 transition ${done ? 'border-emerald-200 bg-emerald-50' : open ? 'border-softblue-200 bg-white hover:border-softblue-400' : 'border-softblue-100 bg-softblue-50/60'}`}>
                  <p className="text-xs font-extrabold text-softblue-400">Sublevel {s.id}</p>
                  <p className="font-extrabold text-softblue-800 text-sm">{s.title}</p>
                  <p className="mt-1.5">
                    {done ? <Badge tone="green">Selesai</Badge> : open ? <Badge tone="blue">Terbuka</Badge> : <Badge tone="red">Terkunci</Badge>}
                  </p>
                </Link>
              );
            })}
          </div>
        </Card>
      ))}
    </div>
  );
}