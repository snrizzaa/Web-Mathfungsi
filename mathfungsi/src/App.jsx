import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './lib/auth';
import * as api from './lib/api';
import Layout from './components/Layout';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Forgot from './pages/Forgot';
import Setup from './pages/Setup';
import { Petunjuk, Tujuan } from './pages/Info';
import StudentDashboard from './pages/StudentDashboard';
import SublevelPage from './pages/SublevelPage';
import EvaluationPage, { EvaluationList } from './pages/EvaluationPage';
import History from './pages/History';
import Profile from './pages/Profile';
import { MateriList, LatihanList, MisiList } from './pages/MaterialList';
import TeacherDashboard from './pages/TeacherDashboard';

function Guard({ role, children }) {
  const { user } = useAuth();
  const loc = useLocation();
  if (!user) return <Navigate to="/login" state={{ from: loc.pathname }} replace />;
  if (role && user.role !== role) return <Navigate to={user.role === 'teacher' ? '/guru' : '/siswa'} replace />;
  return children;
}

function Shell() {
  const { user } = useAuth();
  const provisioned = api.isProvisioned();

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/setup" element={provisioned ? <Navigate to="/login" replace /> : <Setup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/lupa-password" element={<Forgot />} />
        <Route path="/petunjuk" element={<Petunjuk />} />
        <Route path="/tujuan" element={<Tujuan />} />
        <Route path="/materi-publik" element={<MateriList publicMode />} />

        <Route path="/siswa" element={<Guard role="student"><StudentDashboard /></Guard>} />
        <Route path="/siswa/level/:levelId/sub/:subId" element={<Guard role="student"><SublevelPage /></Guard>} />
        <Route path="/siswa/materi" element={<Guard role="student"><MateriList /></Guard>} />
        <Route path="/siswa/latihan" element={<Guard role="student"><LatihanList /></Guard>} />
        <Route path="/siswa/misi" element={<Guard role="student"><MisiList /></Guard>} />
        <Route path="/siswa/evaluasi" element={<Guard role="student"><EvaluationList /></Guard>} />
        <Route path="/siswa/evaluasi/:evalId" element={<Guard role="student"><EvaluationPage /></Guard>} />
        <Route path="/siswa/riwayat" element={<Guard role="student"><History /></Guard>} />
        <Route path="/siswa/profil" element={<Guard role="student"><Profile /></Guard>} />

        <Route path="/guru" element={<Guard role="teacher"><TeacherDashboard /></Guard>} />

        <Route path="*" element={<Navigate to={user ? (user.role === 'teacher' ? '/guru' : '/siswa') : '/'} replace />} />
      </Routes>
    </Layout>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <HashRouter>
        <Bootstrap />
      </HashRouter>
    </AuthProvider>
  );
}

function Bootstrap() {
  const provisioned = api.isProvisioned();
  const { user } = useAuth();
  if (!provisioned && !user && !window.location.hash.includes('setup')) {
    // arahkan ke setup pada kunjungan pertama
    return <Navigate to="/setup" replace />;
  }
  return <Shell />;
}