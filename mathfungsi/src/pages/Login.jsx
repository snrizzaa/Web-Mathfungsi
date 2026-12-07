import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../lib/auth';
import { Button, Card, Input } from '../components/UI';

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [u, setU] = useState(''); const [p, setP] = useState('');
  const [show, setShow] = useState(false); const [err, setErr] = useState('');

  const submit = (e) => {
    e.preventDefault();
    setErr('');
    if (!u || !p) return setErr('Username dan password wajib diisi.');
    const r = login(u, p);
    if (r.error) return setErr(r.error);
    nav(r.user.role === 'teacher' ? '/guru' : '/siswa');
  };

  return (
    <div className="max-w-md mx-auto">
      <Card>
        <div className="text-center mb-6">
          <div className="w-16 h-16 mx-auto rounded-3xl bg-gradient-to-br from-softblue-400 to-softblue-600 grid place-items-center text-white text-2xl font-extrabold mb-3">M</div>
          <h1 className="text-2xl font-extrabold text-softblue-800">Masuk ke MATHFUNGSI</h1>
          <p className="text-sm text-softblue-500 font-semibold mt-1">
            Gunakan NISN untuk siswa atau username untuk guru/admin.
          </p>
        </div>
        <form onSubmit={submit} className="space-y-4">
          <Input label="Username / NISN" value={u} onChange={e => setU(e.target.value)} placeholder="contoh: 0012345678" />
          <div className="relative">
            <Input label="Password" type={show ? 'text' : 'password'} value={p} onChange={e => setP(e.target.value)} placeholder="••••••••" />
            <button type="button" onClick={() => setShow(s => !s)}
              className="absolute right-3 bottom-2.5 text-xs font-extrabold text-softblue-500">{show ? 'Sembunyikan' : 'Tampilkan'}</button>
          </div>
          {err && <p className="text-sm font-bold text-rose-500 bg-rose-50 rounded-xl px-4 py-2">{err}</p>}
          <Button type="submit" className="w-full">Masuk</Button>
        </form>
        <div className="mt-4 text-center space-y-2">
          <Link to="/lupa-password" className="text-sm font-bold text-softblue-500 hover:underline block">Lupa password?</Link>
          <p className="text-xs text-softblue-400 font-semibold">
            Siswa baru? Akun dibuat oleh guru. Hubungi gurumu bila belum memiliki akun.
          </p>
        </div>
      </Card>
    </div>
  );
}