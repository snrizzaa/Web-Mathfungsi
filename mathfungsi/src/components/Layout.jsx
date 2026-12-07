import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../lib/auth';
import { Avatar } from './Avatars';
import { Button } from './UI';

export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const nav = useNavigate();
  const [open, setOpen] = useState(false);

  const studentMenu = [
    ['/siswa', 'Beranda'], ['/siswa/petualangan', 'Petualangan'], ['/siswa/materi', 'Materi'],
    ['/siswa/latihan', 'Latihan'], ['/siswa/misi', 'Misi'], ['/siswa/evaluasi', 'Evaluasi'],
    ['/siswa/riwayat', 'Riwayat Belajar'], ['/siswa/profil', 'Profil Saya']
  ];
  const teacherMenu = [['/guru', 'Dashboard Guru']];
  const menu = !user ? [] : user.role === 'teacher' ? teacherMenu : studentMenu;

  const cls = ({ isActive }) =>
    `block px-4 py-2.5 rounded-2xl font-bold text-sm transition ${isActive ? 'bg-softblue-500 text-white' : 'text-softblue-700 hover:bg-softblue-100'}`;

  return (
    <div className="min-h-screen bg-gradient-to-b from-softblue-50 to-white">
      <header className="sticky top-0 z-40 bg-white/85 backdrop-blur border-b border-softblue-100">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-3">
          <Link to={user ? (user.role === 'teacher' ? '/guru' : '/siswa') : '/'} className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-softblue-400 to-softblue-600 grid place-items-center text-white font-extrabold">M</div>
            <div className="leading-tight">
              <p className="font-extrabold text-softblue-800 text-sm sm:text-base">MATHFUNGSI</p>
              <p className="text-[10px] text-softblue-400 font-bold hidden sm:block">Petualangan Fungsi Linear</p>
            </div>
          </Link>
          <nav className="hidden lg:flex items-center gap-1 ml-6">
            {menu.map(([to, label]) => <NavLink key={to} to={to} end={to === '/siswa' || to === '/guru'} className={cls}>{label}</NavLink>)}
          </nav>
          <div className="ml-auto flex items-center gap-3">
            {user && (
              <div className="hidden sm:flex items-center gap-2">
                {user.role === 'student' && <Avatar keyName={user.avatar} size={36} />}
                <div className="text-right leading-tight">
                  <p className="text-sm font-extrabold text-softblue-800">{user.name}</p>
                  <p className="text-[11px] text-softblue-400 font-bold">{user.role === 'teacher' ? 'Guru/Admin' : user.kelas}</p>
                </div>
              </div>
            )}
            {user
              ? <Button variant="soft" onClick={() => { logout(); nav('/'); }}>Keluar</Button>
              : <Button onClick={() => nav('/login')}>Masuk</Button>}
            {user && (
              <button className="lg:hidden text-2xl text-softblue-600" onClick={() => setOpen(o => !o)}>☰</button>
            )}
          </div>
        </div>
        {open && user && (
          <div className="lg:hidden border-t border-softblue-100 bg-white px-3 py-3 space-y-1">
            {menu.map(([to, label]) => <NavLink key={to} to={to} end={to === '/siswa' || to === '/guru'} className={cls} onClick={() => setOpen(false)}>{label}</NavLink>)}
          </div>
        )}
      </header>
      <main className="max-w-7xl mx-auto px-4 py-6">{children}</main>
      <footer className="max-w-7xl mx-auto px-4 py-8 text-center text-xs text-softblue-400 font-semibold">
        MATHFUNGSI · Universitas Singaperbangsa Karawang
      </footer>
    </div>
  );
}