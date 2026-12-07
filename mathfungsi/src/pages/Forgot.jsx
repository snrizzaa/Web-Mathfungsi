import { useState } from 'react';
import { Link } from 'react-router-dom';
import * as api from '../lib/api';
import { Button, Card, Input } from '../components/UI';

export default function Forgot() {
  const [nisn, setNisn] = useState('');
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');
  const [token, setToken] = useState('');
  const [pw1, setPw1] = useState(''); const [pw2, setPw2] = useState('');
  const [done, setDone] = useState('');

  return (
    <div className="max-w-lg mx-auto space-y-5">
      <Card>
        <h1 className="text-xl font-extrabold text-softblue-800 mb-1">Lupa Password (Langkah 1)</h1>
        <p className="text-sm text-softblue-500 font-semibold mb-4">
          Masukkan NISN. Permintaan akan diteruskan ke guru untuk diverifikasi.
        </p>
        <div className="space-y-3">
          <Input label="NISN" value={nisn} onChange={e => setNisn(e.target.value)} placeholder="0012345678" />
          <Button onClick={() => {
            setErr(''); setMsg('');
            const r = api.requestReset(nisn);
            r.error ? setErr(r.error) : setMsg('Permintaan terkirim. Tunggu persetujuan guru, lalu minta token reset.');
          }} className="w-full">Kirim Permintaan</Button>
          {msg && <p className="text-sm font-bold text-emerald-600 bg-emerald-50 rounded-xl px-4 py-2">{msg}</p>}
          {err && <p className="text-sm font-bold text-rose-500 bg-rose-50 rounded-xl px-4 py-2">{err}</p>}
        </div>
      </Card>

      <Card>
        <h1 className="text-xl font-extrabold text-softblue-800 mb-1">Langkah 2 — Gunakan Token</h1>
        <p className="text-sm text-softblue-500 font-semibold mb-4">
          Guru akan memberikan token setelah memverifikasi identitasmu.
        </p>
        <div className="space-y-3">
          <Input label="Token Reset" value={token} onChange={e => setToken(e.target.value)} placeholder="Masukkan token dari guru" />
          <Input label="Password Baru" type="password" value={pw1} onChange={e => setPw1(e.target.value)} />
          <Input label="Konfirmasi Password" type="password" value={pw2} onChange={e => setPw2(e.target.value)} />
          <Button variant="success" className="w-full" onClick={() => {
            setErr(''); setDone('');
            if (pw1.length < 6) return setErr('Password minimal 6 karakter.');
            if (pw1 !== pw2) return setErr('Konfirmasi password tidak sama.');
            const r = api.consumeResetToken(token, pw1);
            r.error ? setErr(r.error) : setDone('Password berhasil diubah. Silakan masuk.');
          }}>Simpan Password Baru</Button>
          {done && <p className="text-sm font-bold text-emerald-600 bg-emerald-50 rounded-xl px-4 py-2">{done}</p>}
          {err && <p className="text-sm font-bold text-rose-500 bg-rose-50 rounded-xl px-4 py-2">{err}</p>}
        </div>
      </Card>
      <p className="text-center"><Link to="/login" className="text-sm font-bold text-softblue-500 hover:underline">← Kembali ke halaman masuk</Link></p>
    </div>
  );
}