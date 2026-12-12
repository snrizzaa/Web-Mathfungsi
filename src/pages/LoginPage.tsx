// src/pages/LoginPage.tsx
import React, { useState } from 'react';
import { Eye, EyeOff, KeyRound, LogIn, ArrowLeft, ShieldCheck, AlertCircle, CheckCircle2 } from 'lucide-react';
import { supabase, toInternalEmail } from '../lib/supabase';

interface LoginPageProps {
  onLoginSuccess: (role: 'student' | 'teacher', accountStatus: string) => void;
  onBackHome: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess, onBackHome }) => {
  const [mode, setMode] = useState<'login' | 'forgot'>('login');
  const [identifier, setIdentifier] = useState(''); // NISN atau Username Guru
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setInfoMsg(null);

    if (!identifier.trim() || !password) {
      setErrorMsg('Harap isi NISN/Username dan Password.');
      return;
    }

    setLoading(true);
    try {
      const email = toInternalEmail(identifier);
      const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (authError || !authData.user) {
        throw new Error('NISN/Username atau password tidak sesuai.');
      }

      // Ambil role & status akun dari database
      const { data: userRow, error: userErr } = await supabase
        .from('users')
        .select('role, account_status')
        .eq('id', authData.user.id)
        .single();

      if (userErr || !userRow) {
        await supabase.auth.signOut();
        throw new Error('Data akun tidak ditemukan di sistem.');
      }

      if (userRow.account_status === 'disabled' || userRow.account_status === 'rejected') {
        await supabase.auth.signOut();
        throw new Error('Akun Anda dinonaktifkan atau ditolak. Hubungi guru pengampu.');
      }

      // Catat aktivitas login
      await supabase.from('activity_logs').insert({
        user_id: authData.user.id,
        action: 'USER_LOGIN',
        details: { role: userRow.role, status: userRow.account_status },
      });

      onLoginSuccess(userRow.role, userRow.account_status);
    } catch (err: any) {
      setErrorMsg(err.message || 'Gagal masuk ke sistem.');
    } finally {
      setLoading(false);
    }
  };

  const handleRequestReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setInfoMsg(null);

    const cleanNisn = identifier.trim();
    if (!cleanNisn) {
      setErrorMsg('Masukkan NISN Anda terlebih dahulu.');
      return;
    }

    setLoading(true);
    try {
      // Panggil RPC backend aman agar NISN publik tidak terekspos bebas
      const { data, error } = await supabase.rpc('request_student_password_reset', {
        p_nisn: cleanNisn,
      });

      if (error) throw new Error(error.message);
      if (!data?.success) {
        throw new Error(data?.message || 'NISN tidak terdaftar atau masih memiliki permintaan aktif.');
      }

      setInfoMsg(
        'Permintaan reset password terkirim ke Dashboard Guru. Temui guru untuk verifikasi identitas sebelum membuat password baru.'
      );
      setIdentifier('');
    } catch (err: any) {
      setErrorMsg(err.message || 'Gagal mengajukan reset password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-indigo-50 to-teal-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-sky-100 p-7 space-y-6">
        <button
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-sky-600 transition"
        >
          <ArrowLeft className="w-4 h-4" /> Kembali ke Beranda
        </button>

        {/* Identitas Website & UNSIKA */}
        <div className="text-center space-y-2">
          <div className="flex items-center justify-center gap-3">
            <img src="/unsika.png" alt="Logo UNSIKA" className="h-11 w-auto object-contain" />
            <div className="h-7 w-px bg-slate-200" />
            <span className="px-3 py-1 rounded-2xl bg-sky-100 text-sky-700 font-extrabold text-sm tracking-wide">
              MATHFUNGSI
            </span>
          </div>
          <h1 className="text-xl font-extrabold text-slate-800">
            {mode === 'login' ? 'Masuk ke Petualangan' : 'Lupa Password Siswa'}
          </h1>
          <p className="text-xs text-slate-500">
            {mode === 'login'
              ? 'Gunakan NISN (untuk Siswa) atau Username (untuk Guru). Sistem mengenali peran akun secara otomatis.'
              : 'Masukkan NISN Anda untuk mengajukan verifikasi reset password kepada guru.'}
          </p>
        </div>

        {errorMsg && (
          <div className="flex items-start gap-2.5 bg-rose-50 border border-rose-200 text-rose-800 text-xs p-3.5 rounded-2xl">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
            <span>{errorMsg}</span>
          </div>
        )}

        {infoMsg && (
          <div className="flex items-start gap-2.5 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs p-3.5 rounded-2xl">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
            <span>{infoMsg}</span>
          </div>
        )}

        {mode === 'login' ? (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">NISN / Username</label>
              <input
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="Contoh: 0123456789"
                className="w-full px-4 py-2.5 rounded-2xl border border-slate-200 focus:border-sky-400 focus:ring-2 focus:ring-sky-100 outline-none text-sm"
                autoComplete="username"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Password</label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan password akun"
                  className="w-full px-4 py-2.5 rounded-2xl border border-slate-200 focus:border-sky-400 focus:ring-2 focus:ring-sky-100 outline-none text-sm pr-11"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3.5 top-2.5 text-slate-400 hover:text-slate-600"
                  aria-label="Tampilkan atau sembunyikan password"
                >
                  {showPass ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setMode('forgot');
                  setErrorMsg(null);
                  setInfoMsg(null);
                }}
                className="text-xs font-bold text-sky-600 hover:underline"
              >
                Lupa Password?
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white font-extrabold text-sm shadow-[0_4px_0_#0284C7] active:translate-y-0.5 transition flex items-center justify-center gap-2 disabled:opacity-60"
            >
              <LogIn className="w-4 h-4" />
              {loading ? 'Memeriksa Akun...' : 'Masuk Sekarang'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleRequestReset} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">NISN Siswa</label>
              <input
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="Masukkan 10 digit NISN Anda"
                className="w-full px-4 py-2.5 rounded-2xl border border-slate-200 focus:border-amber-400 focus:ring-2 focus:ring-amber-100 outline-none text-sm"
              />
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3 text-xs text-amber-900 flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 shrink-0 text-amber-600 mt-0.5" />
              <span>
                Demi keamanan akun, reset password memerlukan persetujuan guru setelah memverifikasi identitas Anda di kelas.
              </span>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-2xl bg-amber-400 hover:bg-amber-500 text-amber-950 font-extrabold text-sm shadow-[0_4px_0_#D97706] active:translate-y-0.5 transition flex items-center justify-center gap-2 disabled:opacity-60"
            >
              <KeyRound className="w-4 h-4" />
              {loading ? 'Mengirim Permintaan...' : 'Ajukan Reset Password'}
            </button>

            <button
              type="button"
              onClick={() => {
                setMode('login');
                setErrorMsg(null);
                setInfoMsg(null);
              }}
              className="w-full text-center text-xs font-bold text-slate-500 hover:text-slate-700"
            >
              Kembali ke Halaman Login
            </button>
          </form>
        )}
      </div>
    </div>
  );
};