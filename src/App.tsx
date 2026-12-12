import React, { useState, useEffect } from 'react';
import { Compass, BookOpen, LogIn, HelpCircle, Target, Sparkles } from 'lucide-react';
import { supabase } from './lib/supabase';
import { LoginPage } from './pages/LoginPage';
import { LearningHub } from './pages/LearningHub';
import { StudentDashboard } from './pages/StudentDashboard';
import { TeacherDashboard } from './pages/TeacherDashboard';

type AppView = 'landing' | 'guide' | 'learning' | 'login' | 'student_dash' | 'teacher_dash';

export function App() {
  const [view, setView] = useState<AppView>('landing');
  const [selectedSublevel, setSelectedSublevel] = useState<string>('1.1');
  const [learningStep, setLearningStep] = useState<'story' | 'material' | 'practice'>('story');
  const [sessionUserId, setSessionUserId] = useState<string | null>(null);
  const [studentId, setStudentId] = useState<string | null>(null);
  const [accountStatus, setAccountStatus] = useState<string>('pending');

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        syncUserProfile(session.user.id);
      }
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        syncUserProfile(session.user.id);
      } else {
        setSessionUserId(null);
        setStudentId(null);
      }
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  const syncUserProfile = async (uid: string) => {
    setSessionUserId(uid);
    const { data: uRow } = await supabase.from('users').select('role, account_status').eq('id', uid).single();
    if (!uRow) return;
    setAccountStatus(uRow.account_status);

    if (uRow.role === 'student') {
      const { data: st } = await supabase.from('students').select('id').eq('user_id', uid).single();
      setStudentId(st?.id || null);
      setView('student_dash');
    } else {
      setView('teacher_dash');
    }
  };

  const handleOpenLearning = (sublevelCode: string, step: 'story' | 'material' | 'practice' = 'story') => {
    setSelectedSublevel(sublevelCode);
    setLearningStep(step);
    setView('learning');
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setView('landing');
  };

  if (view === 'login') {
    return (
      <LoginPage
        onBackHome={() => setView('landing')}
        onLoginSuccess={(role, status) => {
          setAccountStatus(status);
          setView(role === 'student' ? 'student_dash' : 'teacher_dash');
        }}
      />
    );
  }

  if (view === 'learning') {
    return (
      <div className="min-h-screen bg-slate-50">
        <LearningHub
          sublevelCode={selectedSublevel}
          initialStep={learningStep}
          studentId={studentId}
          onBackToMap={() => setView(sessionUserId ? 'student_dash' : 'landing')}
          onGoToMission={() => {
            if (!sessionUserId) {
              setView('login');
            } else {
              setView('student_dash');
            }
          }}
        />
      </div>
    );
  }

  if (view === 'student_dash' && sessionUserId) {
    return (
      <StudentDashboard
        userId={sessionUserId}
        accountStatus={accountStatus}
        onOpenLearning={handleOpenLearning}
        onLogout={handleLogout}
      />
    );
  }

  if (view === 'teacher_dash' && sessionUserId) {
    return <TeacherDashboard userId={sessionUserId} onLogout={handleLogout} />;
  }

  if (view === 'guide') {
    return (
      <div className="min-h-screen bg-sky-50/50 p-6">
        <div className="max-w-3xl mx-auto bg-white rounded-3xl p-7 shadow-sm border border-sky-100 space-y-6">
          <button onClick={() => setView('landing')} className="text-xs font-bold text-sky-600 hover:underline">
            &larr; Kembali ke Halaman Utama
          </button>
          <h1 className="text-2xl font-extrabold text-slate-800 flex items-center gap-2">
            <Target className="w-6 h-6 text-sky-500" /> Petunjuk & Tujuan Pembelajaran MATHFUNGSI
          </h1>
          <div className="grid sm:grid-cols-2 gap-4 text-sm text-slate-700">
            <div className="p-4 rounded-2xl bg-sky-50">
              <p className="font-extrabold text-sky-900">1. Belajar Bebas (Tanpa Login)</p>
              <p className="mt-1 text-xs leading-relaxed">
                Kamu dapat membaca Cerita Kota Mathfungsi, mencoba Grafik Kartesius Interaktif, mempelajari Materi, dan berlatih soal kapan saja.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-amber-50">
              <p className="font-extrabold text-amber-900">2. Misi & Evaluasi (Login NISN)</p>
              <p className="mt-1 text-xs leading-relaxed">
                Masuk dengan NISN untuk menyimpan progres lintas HP/laptop, memilih avatar karakter, menyelesaikan Misi, dan mengerjakan Evaluasi.
              </p>
            </div>
          </div>
          <div className="space-y-2 text-sm text-slate-700">
            <h2 className="font-extrabold text-slate-800">Tujuan Pembelajaran (4 Level):</h2>
            <ul className="list-disc pl-5 space-y-1 text-xs leading-relaxed">
              <li><strong>Level 1 (Pasar Mathfungsi):</strong> Mengidentifikasi hubungan antarvariabel, konsep fungsi linear, dan tingkat perubahan.</li>
              <li><strong>Level 2 (Taman Mathfungsi):</strong> Menggambar grafik fungsi linear pada bidang Kartesius serta menafsirkan gradien.</li>
              <li><strong>Level 3 (Festival Mathfungsi):</strong> Menyusun persamaan garis lurus dan menyelesaikan sistem persamaan linear dua variabel.</li>
              <li><strong>Level 4 (Misi Akhir):</strong> Memodelkan dan mengambil keputusan berbasis fungsi linear dalam masalah kontekstual.</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 via-white to-indigo-50">
      <header className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src="/unsika.png" alt="Logo Universitas Singaperbangsa Karawang" className="h-11 w-auto object-contain" />
          <div>
            <span className="font-extrabold text-sky-700 text-base block leading-none">MATHFUNGSI</span>
            <span className="text-[11px] text-slate-500 font-semibold">Universitas Singaperbangsa Karawang</span>
          </div>
        </div>

        <nav className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={() => setView('guide')}
            className="px-3 py-2 rounded-2xl text-xs font-bold text-slate-600 hover:bg-sky-50 flex items-center gap-1.5"
          >
            <HelpCircle className="w-4 h-4 text-sky-500" />
            <span className="hidden sm:inline">Petunjuk & Tujuan</span>
          </button>
          <button
            onClick={() => handleOpenLearning('1.1', 'story')}
            className="px-3 py-2 rounded-2xl text-xs font-bold text-slate-600 hover:bg-sky-50 flex items-center gap-1.5"
          >
            <BookOpen className="w-4 h-4 text-emerald-500" />
            <span className="hidden sm:inline">Materi</span>
          </button>
          <button
            onClick={() => setView('login')}
            className="px-4 py-2.5 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white text-xs font-extrabold shadow-[0_3px_0_#0284C7] flex items-center gap-1.5"
          >
            <LogIn className="w-4 h-4" /> Masuk
          </button>
        </nav>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-12 text-center space-y-6">
        <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-sky-100 text-sky-800 text-xs font-extrabold">
          <Sparkles className="w-4 h-4 text-sky-600" /> Media Pembelajaran Matematika SMP Kelas VIII
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
          MATHFUNGSI: <span className="text-sky-600">Petualangan Fungsi Linear</span>
        </h1>
        <p className="text-base sm:text-lg font-bold text-indigo-600">Jelajahi, Pelajari, dan Kuasai Fungsi Linear!</p>
        <p className="max-w-2xl mx-auto text-sm text-slate-600 leading-relaxed">
          Bantu Pak Damar, Naya, Bu Rani, dan Kak Arga menyelamatkan persiapan Festival Kota Cerdas melalui eksplorasi grafik interaktif, cerita kontekstual, misi petualangan, dan tantangan literasi numerasi.
        </p>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={() => setView('login')}
            className="px-7 py-3.5 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white font-extrabold text-sm shadow-[0_5px_0_#0284C7] active:translate-y-0.5 transition flex items-center gap-2"
          >
            <Compass className="w-5 h-5" /> Mulai Petualangan (Login NISN)
          </button>
          <button
            onClick={() => handleOpenLearning('2.2', 'material')}
            className="px-6 py-3.5 rounded-2xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-extrabold text-sm shadow-sm transition"
          >
            Coba Grafik Kartesius Interaktif
          </button>
        </div>
      </main>
    </div>
  );
}

export default App;