// src/pages/StudentDashboard.tsx
import React, { useState, useEffect } from 'react';
import {
  Compass,
  BookOpen,
  History,
  User,
  LogOut,
  Award,
  Sparkles,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Menu,
  X,
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import { AdventureMap, LevelUnit } from '../components/AdventureMap';
import { AVATAR_LIST, AvatarCode } from '../components/avatars/StudentAvatars';

type StudentTab = 'map' | 'mission' | 'evaluation' | 'history' | 'profile';

interface StudentDashboardProps {
  userId: string;
  accountStatus: string;
  onOpenLearning: (sublevelCode: string, step: 'story' | 'material' | 'practice') => void;
  onLogout: () => void;
}

export const StudentDashboard: React.FC<StudentDashboardProps> = ({
  userId,
  accountStatus,
  onOpenLearning,
  onLogout,
}) => {
  const [activeTab, setActiveTab] = useState<StudentTab>('map');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [student, setStudent] = useState<any>(null);
  const [levels, setLevels] = useState<LevelUnit[]>([]);
  const [attemptsHistory, setAttemptsHistory] = useState<any[]>([]);
  const [activeMission, setActiveMission] = useState<any>(null);
  const [missionAnswer, setMissionAnswer] = useState('');
  const [missionFeedback, setMissionFeedback] = useState<string | null>(null);

  // State Evaluasi (Pretest / Level 1-4 / Posttest)
  const [activeEval, setActiveEval] = useState<any>(null);
  const [evalQuestions, setEvalQuestions] = useState<any[]>([]);
  const [evalAnswers, setEvalAnswers] = useState<Record<string, any>>({});
  const [secondsLeft, setSecondsLeft] = useState<number>(0);
  const [loading, setLoading] = useState(true);

  const isApproved = accountStatus === 'approved';

  useEffect(() => {
    loadStudentWorkspace();
  }, [userId]);

  // Countdown timer saat mengerjakan Evaluasi
  useEffect(() => {
    if (activeTab !== 'evaluation' || !activeEval || secondsLeft <= 0) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          submitEvaluation();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [activeTab, activeEval, secondsLeft]);

  const loadStudentWorkspace = async () => {
    setLoading(true);
    // 1. Ambil profil siswa dari Supabase
    const { data: st } = await supabase
      .from('students')
      .select('*')
      .eq('user_id', userId)
      .single();

    if (!st) {
      setLoading(false);
      return;
    }
    setStudent(st);

    // 2. Ambil struktur 4 Level & 12 Sublevel
    const { data: lvlRows } = await supabase
      .from('levels')
      .select('*, sublevels(*)')
      .order('level_number', { ascending: true });

    // 3. Ambil progres belajar, kontrol akses guru, & riwayat evaluasi dari Supabase
    const [{ data: progRows }, { data: accessRows }, { data: missionRows }, { data: evalRows }, { data: attemptRows }] =
      await Promise.all([
        supabase.from('student_progress').select('*').eq('student_id', st.id),
        supabase.from('access_controls').select('*'),
        supabase.from('missions').select('*'),
        supabase.from('evaluations').select('*'),
        supabase
          .from('student_attempts')
          .select('*, evaluations(title, eval_code)')
          .eq('student_id', st.id)
          .order('started_at', { ascending: false }),
      ]);

    setAttemptsHistory(attemptRows || []);

    const palette = [
      { banner: '#38BDF8', btn: '#0EA5E9', shadow: '#0284C7' },
      { banner: '#34D399', btn: '#10B981', shadow: '#059669' },
      { banner: '#A78BFA', btn: '#8B5CF6', shadow: '#6D28D9' },
      { banner: '#FB7185', btn: '#F43F5E', shadow: '#BE123C' },
    ];

    const mappedLevels: LevelUnit[] = (lvlRows || []).map((l: any, idx: number) => {
      const colors = palette[idx % palette.length];
      const levelEval = (evalRows || []).find((e: any) => e.level_id === l.id);
      const evalAccess = (accessRows || []).find(
        (ac: any) =>
          ac.target_type === 'evaluation' &&
          ac.target_id === levelEval?.id &&
          (ac.student_id === st.id || ac.class_name === st.class_name || (!ac.student_id && !ac.class_name))
      );
      const evalAttemptDone = (attemptRows || []).some(
        (att: any) => att.evaluation_id === levelEval?.id && att.status !== 'in_progress'
      );

      const sortedSubs = (l.sublevels || []).sort((a: any, b: any) => a.order_index - b.order_index);

      return {
        levelNumber: l.level_number,
        title: l.title,
        character: l.character_name,
        bannerColor: colors.banner,
        buttonColor: colors.btn,
        shadowColor: colors.shadow,
        evaluationUnlocked: Boolean(isApproved && evalAccess?.is_unlocked),
        evaluationDone: evalAttemptDone,
        sublevels: sortedSubs.map((s: any) => {
          const prog = (progRows || []).find((p: any) => p.sublevel_id === s.id);
          const missionObj = (missionRows || []).find((m: any) => m.sublevel_id === s.id);
          const missionAccess = (accessRows || []).find(
            (ac: any) =>
              ac.target_type === 'mission' &&
              ac.target_id === missionObj?.id &&
              (ac.student_id === st.id || ac.class_name === st.class_name || (!ac.student_id && !ac.class_name))
          );

          return {
            id: s.id,
            code: s.sublevel_code,
            title: s.title,
            materialDone: Boolean(prog?.material_completed),
            practiceDone: Boolean(prog?.practice_completed),
            missionUnlocked: Boolean(isApproved && missionAccess?.is_unlocked),
            missionDone: Boolean(prog?.mission_completed),
          };
        }),
      };
    });

    setLevels(mappedLevels);
    setLoading(false);
  };

  // Ganti Avatar & Simpan ke Supabase
  const handleSelectAvatar = async (code: AvatarCode) => {
    if (!student) return;
    const { error } = await supabase.from('students').update({ avatar_code: code }).eq('id', student.id);
    if (!error) {
      setStudent({ ...student, avatar_code: code });
    }
  };

  // Buka Misi Sublevel
  const handleOpenMission = async (sublevelCode: string) => {
    if (!isApproved) {
      alert('Akun Anda masih menunggu persetujuan guru untuk membuka Misi.');
      return;
    }
    const { data: sub } = await supabase.from('sublevels').select('id, sublevel_code, title').eq('sublevel_code', sublevelCode).single();
    if (!sub) return;
    const { data: mission } = await supabase.from('missions').select('*').eq('sublevel_id', sub.id).single();
    setActiveMission({
      sublevel: sub,
      mission: mission || {
        title: `Misi Kontekstual ${sublevelCode}`,
        story_context: 'Selesaikan tantangan perhitungan fungsi linear untuk membantu warga Kota Mathfungsi!',
        xp_reward: 50,
      },
    });
    setMissionAnswer('');
    setMissionFeedback(null);
    setActiveTab('mission');
  };

  // Simpan Penyelesaian Misi ke Supabase
  const handleSubmitMission = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!student || !activeMission || !missionAnswer.trim()) return;

    await supabase.from('student_progress').upsert(
      {
        student_id: student.id,
        sublevel_id: activeMission.sublevel.id,
        mission_completed: true,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'student_id,sublevel_id' }
    );

    const newXp = (student.xp || 0) + (activeMission.mission.xp_reward || 50);
    await supabase.from('students').update({ xp: newXp }).eq('id', student.id);
    setStudent({ ...student, xp: newXp });
    setMissionFeedback(`Misi selesai! Anda mendapatkan +${activeMission.mission.xp_reward || 50} XP.`);
    loadStudentWorkspace();
  };

  // Mulai Evaluasi Level / Pretest / Posttest
  const handleStartEvaluation = async (levelNumberOrCode: number | string) => {
    if (!isApproved || !student) return;
    const query =
      typeof levelNumberOrCode === 'number'
        ? supabase.from('evaluations').select('*').eq('level_id', levelNumberOrCode).single()
        : supabase.from('evaluations').select('*').eq('eval_code', levelNumberOrCode).single();

    const { data: evalObj } = await query;
    if (!evalObj) {
      alert('Konfigurasi evaluasi belum tersedia.');
      return;
    }

    const { data: eqLinks } = await supabase
      .from('evaluation_questions')
      .select(`
        order_index,
        question_versions (
          id,
          stem_text,
          points,
          correct_answer_json,
          questions (question_type, numeracy_indicator),
          question_options (option_label, option_text, is_correct)
        )
      `)
      .eq('evaluation_id', evalObj.id)
      .order('order_index', { ascending: true });

    setActiveEval(evalObj);
    setEvalQuestions((eqLinks || []).map((row: any) => row.question_versions));
    setEvalAnswers({});
    setSecondsLeft((evalObj.duration_minutes || 45) * 60);
    setActiveTab('evaluation');
  };

  // Kirim Jawaban Evaluasi ke Supabase
  const submitEvaluation = async () => {
    if (!student || !activeEval) return;

    const { data: attempt } = await supabase
      .from('student_attempts')
      .insert({
        student_id: student.id,
        evaluation_id: activeEval.id,
        attempt_number: 1,
        finished_at: new Date().toISOString(),
        status: 'submitted',
      })
      .select()
      .single();

    if (!attempt) return;

    let autoTotal = 0;
    const answerPayloads = evalQuestions.map((qv: any) => {
      const userAns = evalAnswers[qv.id] ?? '';
      const qType = qv.questions?.question_type;
      let isCorrect: boolean | null = null;
      let score = 0;

      if (qType === 'mcq') {
        const correctOpt = (qv.question_options || []).find((o: any) => o.is_correct);
        isCorrect = correctOpt?.option_label === userAns;
        score = isCorrect ? qv.points : 0;
      } else if (qType === 'short_answer') {
        const expected = String(qv.correct_answer_json?.value || '').trim().toLowerCase();
        isCorrect = String(userAns).trim().toLowerCase() === expected;
        score = isCorrect ? qv.points : 0;
      }
      // Soal uraian (essay) tetap null & score 0 sampai dinilai manual oleh guru
      autoTotal += score;

      return {
        attempt_id: attempt.id,
        question_version_id: qv.id,
        answer_json: { value: userAns },
        is_correct: isCorrect,
        score_awarded: score,
      };
    });

    if (answerPayloads.length > 0) {
      await supabase.from('student_answers').insert(answerPayloads);
    }

    await supabase.from('student_attempts').update({ total_score: autoTotal }).eq('id', attempt.id);
    alert('Jawaban evaluasi berhasil disimpan ke database! Nilai akhir menunggu pemeriksaan soal uraian oleh guru.');
    setActiveEval(null);
    setActiveTab('history');
    loadStudentWorkspace();
  };

  const CurrentAvatarComp =
    AVATAR_LIST.find((a) => a.code === (student?.avatar_code || 'arka'))?.Component || AVATAR_LIST[0].Component;

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center text-slate-500 font-bold">Memuat ruang belajar...</div>;
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      {/* Sidebar Desktop / Drawer Mobile */}
      <aside className="bg-white border-b md:border-b-0 md:border-r border-slate-200 md:w-64 shrink-0 p-4 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <img src="/unsika.png" alt="UNSIKA" className="h-8 w-auto" />
              <span className="font-extrabold text-sky-700 tracking-tight">MATHFUNGSI</span>
            </div>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100"
              aria-label="Menu Navigasi"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          {/* Kartu Profil Mini */}
          <div className="mt-5 p-3.5 rounded-2xl bg-sky-50/80 border border-sky-100 flex items-center gap-3">
            <CurrentAvatarComp size={52} />
            <div className="min-w-0">
              <p className="text-sm font-extrabold text-slate-800 truncate">{student?.full_name || 'Siswa'}</p>
              <p className="text-[11px] text-slate-500">
                Kelas {student?.class_name} &bull; <span className="font-bold text-amber-600">{student?.xp || 0} XP</span>
              </p>
            </div>
          </div>

          {/* Navigasi Utama */}
          <nav className={`${mobileMenuOpen ? 'block' : 'hidden'} md:block mt-5 space-y-1.5`}>
            <button
              onClick={() => {
                setActiveTab('map');
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs font-extrabold transition ${
                activeTab === 'map' ? 'bg-sky-500 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Compass className="w-4 h-4" /> Peta Petualangan
            </button>

            <button
              onClick={() => {
                onOpenLearning('1.1', 'material');
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs font-extrabold text-slate-600 hover:bg-slate-100 transition"
            >
              <BookOpen className="w-4 h-4" /> Materi & Latihan Bebas
            </button>

            <button
              onClick={() => {
                setActiveTab('history');
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs font-extrabold transition ${
                activeTab === 'history' ? 'bg-sky-500 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <History className="w-4 h-4" /> Riwayat & Nilai
            </button>

            <button
              onClick={() => {
                setActiveTab('profile');
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs font-extrabold transition ${
                activeTab === 'profile' ? 'bg-sky-500 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <User className="w-4 h-4" /> Profil & Pilih Avatar
            </button>
          </nav>
        </div>

        <button
          onClick={onLogout}
          className="hidden md:flex items-center gap-2 px-3.5 py-2.5 rounded-2xl text-xs font-bold text-rose-600 hover:bg-rose-50 transition mt-6"
        >
          <LogOut className="w-4 h-4" /> Keluar Akun
        </button>
      </aside>

      {/* Konten Utama */}
      <main className="flex-1 overflow-y-auto">
        {!isApproved && (
          <div className="bg-amber-50 border-b border-amber-200 px-6 py-3 flex items-center gap-2.5 text-xs text-amber-900">
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
            <span>
              <strong>Menunggu Persetujuan Guru:</strong> Anda sudah bisa membaca Materi dan mengerjakan Latihan mandiri, namun Misi & Evaluasi baru terbuka setelah guru menyetujui akun Anda.
            </span>
          </div>
        )}

        {activeTab === 'map' && (
          <div className="py-4">
            {/* Tombol Cepat Pretest & Posttest */}
            <div className="max-w-xl mx-auto px-4 mb-2 flex flex-wrap gap-2 justify-center">
              <button
                disabled={!isApproved}
                onClick={() => handleStartEvaluation('PRETEST')}
                className="px-4 py-2 rounded-2xl bg-indigo-100 hover:bg-indigo-200 text-indigo-900 text-xs font-extrabold disabled:opacity-50"
              >
                Pertemuan 1: Pretest Literasi Numerasi
              </button>
              <button
                disabled={!isApproved}
                onClick={() => handleStartEvaluation('POSTTEST')}
                className="px-4 py-2 rounded-2xl bg-teal-100 hover:bg-teal-200 text-teal-900 text-xs font-extrabold disabled:opacity-50"
              >
                Pertemuan 6: Posttest Literasi Numerasi
              </button>
            </div>

            <AdventureMap
              levels={levels}
              onOpenLearning={onOpenLearning}
              onOpenMission={handleOpenMission}
              onOpenEvaluation={handleStartEvaluation}
            />
          </div>
        )}

        {activeTab === 'mission' && activeMission && (
          <div className="max-w-2xl mx-auto p-6">
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-amber-200 space-y-5">
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-extrabold inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> Misi Sublevel {activeMission.sublevel.sublevel_code}
              </span>
              <h2 className="text-xl font-extrabold text-slate-800">{activeMission.mission.title}</h2>
              <p className="text-sm text-slate-700 leading-relaxed bg-amber-50/60 p-4 rounded-2xl">
                {activeMission.mission.story_context}
              </p>

              <form onSubmit={handleSubmitMission} className="space-y-4">
                <label className="block text-xs font-bold text-slate-700">
                  Tuliskan model matematika, langkah perhitungan, dan keputusan Anda:
                </label>
                <textarea
                  rows={4}
                  value={missionAnswer}
                  onChange={(e) => setMissionAnswer(e.target.value)}
                  placeholder="Contoh: Persamaan biaya total y = 5000x + 2000..."
                  className="w-full p-4 rounded-2xl border border-slate-200 text-sm focus:border-amber-400 outline-none"
                />
                {missionFeedback && (
                  <div className="p-3.5 rounded-2xl bg-emerald-50 text-emerald-800 text-xs font-bold flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" /> {missionFeedback}
                  </div>
                )}
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveTab('map')}
                    className="px-4 py-2.5 rounded-2xl bg-slate-100 text-slate-700 text-xs font-bold"
                  >
                    Kembali ke Peta
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-2xl bg-amber-400 hover:bg-amber-500 text-amber-950 text-xs font-extrabold shadow-[0_3px_0_#D97706]"
                  >
                    Selesaikan Misi (+{activeMission.mission.xp_reward || 50} XP)
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {activeTab === 'evaluation' && activeEval && (
          <div className="max-w-3xl mx-auto p-6 space-y-6">
            <div className="bg-white rounded-3xl p-5 shadow-sm border border-pink-200 flex items-center justify-between sticky top-2 z-10">
              <div>
                <h2 className="text-lg font-extrabold text-slate-800">{activeEval.title}</h2>
                <p className="text-xs text-slate-500">Jawab seluruh soal dengan teliti sebelum waktu habis.</p>
              </div>
              <div className="px-4 py-2 rounded-2xl bg-rose-50 text-rose-700 font-extrabold text-sm flex items-center gap-2">
                <Clock className="w-4 h-4" />
                {Math.floor(secondsLeft / 60)}:{String(secondsLeft % 60).padStart(2, '0')}
              </div>
            </div>

            {evalQuestions.map((qv: any, idx: number) => (
              <div key={qv.id} className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 space-y-3">
                <span className="text-xs font-extrabold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-lg">
                  Soal {idx + 1} &bull; Indikator {qv.questions?.numeracy_indicator} ({qv.points} Poin)
                </span>
                <p className="text-sm text-slate-800 font-medium leading-relaxed">{qv.stem_text}</p>

                {qv.questions?.question_type === 'mcq' ? (
                  <div className="space-y-2">
                    {(qv.question_options || []).map((opt: any) => (
                      <button
                        key={opt.option_label}
                        type="button"
                        onClick={() => setEvalAnswers((prev) => ({ ...prev, [qv.id]: opt.option_label }))}
                        className={`w-full text-left px-4 py-2.5 rounded-xl border text-sm ${
                          evalAnswers[qv.id] === opt.option_label
                            ? 'border-pink-500 bg-pink-50 font-bold text-pink-950'
                            : 'border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        <strong>{opt.option_label}.</strong> {opt.option_text}
                      </button>
                    ))}
                  </div>
                ) : (
                  <textarea
                    rows={qv.questions?.question_type === 'essay' ? 4 : 2}
                    value={evalAnswers[qv.id] || ''}
                    onChange={(e) => setEvalAnswers((prev) => ({ ...prev, [qv.id]: e.target.value }))}
                    placeholder="Ketik jawaban Anda di sini..."
                    className="w-full p-3.5 rounded-2xl border border-slate-200 text-sm"
                  />
                )}
              </div>
            ))}

            <button
              onClick={submitEvaluation}
              className="w-full py-3.5 rounded-2xl bg-pink-500 hover:bg-pink-600 text-white font-extrabold text-sm shadow-[0_4px_0_#BE185D]"
            >
              Kumpulkan Jawaban Evaluasi
            </button>
          </div>
        )}

        {activeTab === 'history' && (
          <div className="max-w-3xl mx-auto p-6 space-y-4">
            <h2 className="text-xl font-extrabold text-slate-800">Riwayat Evaluasi & Pencapaian</h2>
            {attemptsHistory.length === 0 ? (
              <div className="bg-white p-6 rounded-3xl border border-slate-100 text-sm text-slate-500">
                Belum ada riwayat pengerjaan evaluasi yang tersimpan.
              </div>
            ) : (
              attemptsHistory.map((att) => (
                <div key={att.id} className="bg-white p-5 rounded-3xl border border-slate-100 flex items-center justify-between">
                  <div>
                    <p className="font-extrabold text-slate-800">{att.evaluations?.title}</p>
                    <p className="text-xs text-slate-500">
                      Status: <span className="uppercase font-bold">{att.status}</span>
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-lg font-extrabold text-sky-600">{att.total_score}</span>
                    <p className="text-[11px] text-slate-400">Skor Sementara/Akhir</p>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'profile' && (
          <div className="max-w-3xl mx-auto p-6 space-y-6">
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 space-y-4">
              <h2 className="text-xl font-extrabold text-slate-800">Pilih Karakter Avatar Penjelajahmu</h2>
              <p className="text-xs text-slate-500">
                Pilihan avatar tersimpan di akun Anda dan otomatis tampil saat Anda login di HP maupun laptop.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {AVATAR_LIST.map(({ code, name, trait, Component }) => {
                  const selected = (student?.avatar_code || 'arka') === code;
                  return (
                    <button
                      key={code}
                      onClick={() => handleSelectAvatar(code)}
                      className={`p-4 rounded-3xl border-2 flex flex-col items-center text-center transition ${
                        selected ? 'border-sky-500 bg-sky-50/70 shadow-sm' : 'border-slate-100 hover:border-sky-200 bg-white'
                      }`}
                    >
                      <Component size={84} />
                      <p className="mt-2.5 font-extrabold text-sm text-slate-800">{name}</p>
                      <p className="text-[11px] text-slate-500">{trait}</p>
                      {selected && (
                        <span className="mt-2 px-2.5 py-0.5 rounded-full bg-sky-500 text-white text-[10px] font-bold">
                          Terpilih
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};