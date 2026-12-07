import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import * as api from '../lib/api';
import { Button, Card, Input } from '../components/UI';

export default function Setup() {
  const nav = useNavigate();
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [pw1, setPw1] = useState(''); const [pw2, setPw2] = useState('');
  const [err, setErr] = useState('');

  const submit = () => {
    setErr('');
    if (!name || !username) return setErr('Nama dan username wajib diisi.');
    if (pw1.length < 8) return setErr('Password minimal 8 karakter.');
    if (pw1 !== pw2) return setErr('Konfirmasi password tidak sama.');
    api.provisionAdmin({ name, username, password: pw1 });
    nav('/login');
  };

  return (
    <div className="max-w-lg mx-auto">
      <Card>
        <h1 className="text-2xl font-extrabold text-softblue-800 mb-1">Proses Awal (Sekali Saja)</h1>
        <p className="text-sm text-softblue-500 font-semibold mb-5">
          Belum ada akun admin/guru. Buat akun admin pertama di sini. Tidak ada password default yang tertanam di kode.
        </p>
        <div className="space-y-3">
          <Input label="Nama Lengkap" value={name} onChange={e => setName(e.target.value)} />
          <Input label="Username Admin" value={username} onChange={e => setUsername(e.target.value)} />
          <Input label="Password" type="password" value={pw1} onChange={e => setPw1(e.target.value)} />
          <Input label="Konfirmasi Password" type="password" value={pw2} onChange={e => setPw2(e.target.value)} />
          {err && <p className="text-sm font-bold text-rose-500 bg-rose-50 rounded-xl px-4 py-2">{err}</p>}
          <Button onClick={submit} className="w-full">Buat Akun Admin</Button>
        </div>
      </Card>
    </div>
  );
}