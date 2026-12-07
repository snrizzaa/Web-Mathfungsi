import { useState } from 'react';
import { useAuth } from '../lib/auth';
import * as api from '../lib/api';
import { AVATARS, Avatar } from '../components/Avatars';
import { Card, Button, Badge } from '../components/UI';

export default function Profile() {
  const { user, refresh } = useAuth();
  const [sel, setSel] = useState(user.avatar || 'arka');
  const [saved, setSaved] = useState(false);

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      <h1 className="text-2xl font-extrabold text-softblue-900">Profil Saya</h1>

      <Card className="flex flex-wrap items-center gap-5">
        <Avatar keyName={user.avatar} size={110} />
        <div>
          <h2 className="text-xl font-extrabold text-softblue-800">{user.name}</h2>
          <p className="text-sm text-softblue-600 font-bold">NISN {user.nisn} · Kelas {user.kelas}</p>
          <div className="flex gap-2 mt-2">
            <Badge tone={user.status === 'approved' ? 'green' : 'amber'}>
              {user.status === 'approved' ? 'Disetujui' : user.status === 'pending' ? 'Menunggu persetujuan' : 'Perlu verifikasi'}
            </Badge>
            <Badge tone="purple">⭐ {user.xp || 0} XP</Badge>
          </div>
        </div>
      </Card>

      <Card>
        <h2 className="font-extrabold text-softblue-800 mb-1">Pilih Avatar</h2>
        <p className="text-sm text-softblue-500 font-semibold mb-4">Pilih satu karakter yang paling mewakilimu.</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {AVATARS.map(a => (
            <button key={a.key} onClick={() => { setSel(a.key); setSaved(false); }}
              className={`rounded-3xl p-2 border-4 transition relative
                ${sel === a.key ? 'border-softblue-500 bg-softblue-50' : 'border-transparent hover:border-softblue-200'}`}>
              <a.Comp size={90} />
              <p className="text-xs font-extrabold text-softblue-800 mt-1">{a.name}</p>
              <p className="text-[10px] text-softblue-400 font-bold">{a.desc}</p>
              {sel === a.key && <span className="absolute top-1 right-1 w-5 h-5 rounded-full bg-softblue-500 text-white text-[11px] grid place-items-center font-extrabold">✓</span>}
            </button>
          ))}
        </div>
        <div className="mt-4 flex items-center gap-3">
          <Button onClick={() => { api.setAvatar(user.id, sel); refresh(); setSaved(true); }}>Simpan Avatar</Button>
          {saved && <span className="text-sm font-bold text-emerald-600">Avatar tersimpan ✓</span>}
        </div>
      </Card>

      <Card>
        <h2 className="font-extrabold text-softblue-800 mb-2">Badge Saya</h2>
        {(user.badges || []).length === 0
          ? <p className="text-sm text-softblue-500">Belum ada badge.</p>
          : <div className="flex flex-wrap gap-2">{user.badges.map(b => <Badge key={b} tone="purple">🏅 {b}</Badge>)}</div>}
      </Card>
    </div>
  );
}