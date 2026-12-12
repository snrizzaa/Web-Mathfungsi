import React, { useState, useEffect } from 'react';
import {
  Users,
  KeyRound,
  Lock,
  Unlock,
  FilePlus2,
  ClipboardCheck,
  FileSpreadsheet,
  FileText,
  LogOut,
  Check,
  X,
  BarChart3,
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { supabase } from '../lib/supabase';
import {
  AttemptReportRow,
  downloadClassPdfReport,
  downloadStudentPdfReport,
  exportExcelFiveSheets,
} from '../utils/exportReports';

type TeacherTab = 'overview' | 'students' | 'resets' | 'access' | 'questions' | 'grading';

interface TeacherDashboardProps {
  userId: string;
  onLogout: () => void;
}

export const TeacherDashboard: React.FC<TeacherDashboardProps> = ({ userId, onLogout }) => {
  const [activeTab, setActiveTab] = useState<TeacherTab>('overview');
  const [students, setStudents] = useState<any[]>([]);
  const [resetRequests, setResetRequests] = useState<any[]>([]);
  const [missions, setMissions] = useState<any[]>([]);
  const [evaluations, setEvaluations] = useState<any[]>([]);
  const [accessControls, setAccessControls] = useState<any[]>([]);
  const [questions, setQuestions] = useState<any[]>([]);
  const [attempts, setAttempts] = useState<AttemptReportRow[]>([]);
  const [rawAttempts, setRawAttempts] = useState<any[]>([]);
  const [searchStudent, setSearchStudent] = useState('');

  // Form Tambah Soal Baru
  const [newStem, setNewStem] = useState('');
  const [newCategory, setNewCategory] = useState<'practice' | 'evaluation' | 'pretest' | 'posttest'>('practice');
  const [newType, setNewType] = useState<'mcq' | 'short_answer' | 'essay'>('mcq');
  const [newIndicator, setNewIndicator] = useState<number>(1);
  const [newSublevelId, setNewSublevelId] = useState<number>(1);
  const [newCorrectKey, setNewCorrectKey] = useState('A');
  const [newExplanation, setNewExplanation] = useState('');
  const [optA, setOptA] = useState('');
  const [optB, setOptB] = useState('');
  const [optC, setOptC] = useState('');
  const [optD, setOptD] = useState('');

  // State Nilai Uraian Manual
  const [essayScores, setEssayScores] = useState<Record<string, number>>({});
  const [essayComments, setEssayComments] = useState<Record<string, string>>({});

  useEffect(() => {
    loadTeacherData();
  }, []);

  const loadTeacherData = async () => {
    const [
      { data: stRows },
      { data: rstRows },
      { data: mRows },
      { data: eRows },
      { data: acRows },
      { data: qRows },
      { data: attRows },
    ] = await Promise.all([
      supabase.from('students').select('*, users(account_status)').order('class_name', { ascending: true }),
      supabase
        .from('password_reset_requests')
        .select('*, students(full_name, nisn, class_name)')
        .order('created_at', { ascending: false }),
      supabase.from('missions').select('*, sublevels(sublevel_code, title)').order('sublevel_id', { ascending: true }),
      supabase.from('evaluations').select('*').order('eval_code', { ascending: true }),
      supabase.from('access_controls').select('*'),
      supabase
        .from('questions')
        .select('*, sublevels(sublevel_code), question_versions(*)')
        .order('created_at', { ascending: false }),
      supabase
        .from('student_attempts')
        .select(`
          *,
          students(full_name, nisn, class_name),
          evaluations(title, eval_code),
          student_answers(
            id,
            answer_json,
            is_correct,
            score_awarded,
            question_versions(stem_text, correct_answer_json, questions(numeracy_indicator, question_type)),
            teacher_grades(manual_score, teacher_comment)
          )
        `)
        .order('started_at', { ascending: false }),
    ]);

    setStudents(stRows || []);
    setResetRequests(rstRows || []);
    setMissions(mRows || []);
    setEvaluations(eRows || []);
    setAccessControls(acRows || []);
    setQuestions(qRows || []);
    setRawAttempts(attRows || []);

    const mappedReports: AttemptReportRow[] = (attRows || []).map((att: any) => ({
      studentName: att.students?.full_name || '-',
      nisn: att.students?.nisn || '-',
      className: att.students?.class_name || '-',
      evaluationTitle: att.evaluations?.title || '-',
      startedAt: att.started_at,
      finishedAt: att.finished_at || '-',
      attemptNumber: att.attempt_number,
      totalScore: Number(att.total_score || 0),
      status: att.status,
      answers: (att.student_answers || []).map((ans: any, idx: number) => ({
        questionNumber: idx + 1,
        stem: ans.question_versions?.stem_text || '',
        indicator: ans.question_versions?.questions?.numeracy_indicator || 1,
        studentAnswer: ans.answer_json?.value || '',
        correctAnswer: ans.question_versions?.correct_answer_json?.value || '',
        isCorrect: ans.is_correct,
        scoreAwarded: Number(ans.score_awarded || 0),
        teacherComment: ans.teacher_grades?.[0]?.teacher_comment || '',
      })),
    }));
    setAttempts(mappedReports);
  };

  // 1. Setujui atau Tolak Akun Siswa
  const handleStudentApproval = async (studentUserId: string, status: 'approved' | 'rejected' | 'disabled') => {
    await supabase.from('users').update({ account_status: status }).eq('id', studentUserId);
    loadTeacherData();
  };

  // 2. Setujui / Tolak Permintaan Reset Password Siswa
  const handleResetApproval = async (reqId: string, decision: 'approved' | 'rejected') => {
    const token = decision === 'approved' ? crypto.randomUUID().slice(0, 8).toUpperCase() : null;
    await supabase
      .from('password_reset_requests')
      .update({
        status: decision,
        reset_token_hash: token,
        expires_at: decision === 'approved' ? new Date(Date.now() + 3600 * 1000).toISOString() : null,
        reviewed_by: userId,
      })
      .eq('id', reqId);

    if (token) {
      alert(`Permintaan disetujui. Berikan kode verifikasi satu kali pakai ini kepada siswa: ${token}`);
    }
    loadTeacherData();
  };

  // 3. Buka / Kunci Misi atau Evaluasi
  const toggleAccessControl = async (targetType: 'mission' | 'evaluation', targetId: string) => {
    const existing = accessControls.find(
      (ac) => ac.target_type === targetType && ac.target_id === targetId && !ac.class_name && !ac.student_id
    );
    if (existing) {
      await supabase
        .from('access_controls')
        .update({ is_unlocked: !existing.is_unlocked })
        .eq('id', existing.id);
    } else {
      await supabase.from('access_controls').insert({
        target_type: targetType,
        target_id: targetId,
        is_unlocked: true,
      });
    }
    loadTeacherData();
  };

  // 4. Tambah Soal Baru ke Bank Soal (Terversi)
  const handleCreateQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStem.trim()) return;

    const { data: qRow } = await supabase
      .from('questions')
      .insert({
        sublevel_id: newSublevelId,
        category: newCategory,
        numeracy_indicator: newIndicator,
        question_type: newType,
        difficulty: 'medium',
        current_version: 1,
      })
      .select()
      .single();

    if (!qRow) return;

    const { data: verRow } = await supabase
      .from('question_versions')
      .insert({
        question_id: qRow.id,
        version_number: 1,
        stem_text: newStem,
        points: newType === 'essay' ? 15 : 10,
        correct_answer_json: { value: newCorrectKey },
        explanation: newExplanation || 'Gunakan konsep fungsi linear untuk menyelesaikan masalah.',
      })
      .select()
      .single();

    if (verRow && newType === 'mcq') {
      await supabase.from('question_options').insert([
        { question_version_id: verRow.id, option_label: 'A', option_text: optA, is_correct: newCorrectKey === 'A' },
        { question_version_id: verRow.id, option_label: 'B', option_text: optB, is_correct: newCorrectKey === 'B' },
        { question_version_id: verRow.id, option_label: 'C', option_text: optC, is_correct: newCorrectKey === 'C' },
        { question_version_id: verRow.id, option_label: 'D', option_text: optD, is_correct: newCorrectKey === 'D' },
      ]);
    }

    setNewStem('');
    setNewExplanation('');
    setOptA('');
    setOptB('');
    setOptC('');
    setOptD('');
    alert('Soal berhasil disimpan ke Bank Soal!');
    loadTeacherData();
  };

  // 5. Simpan Nilai Uraian Manual Guru
  const handleGradeEssay = async (answerId: string, attemptId: string) => {
    const score = Number(essayScores[answerId] || 0);
    const comment = essayComments[answerId] || '';

    await supabase.from('teacher_grades').upsert(
      {
        student_answer_id: answerId,
        graded_by: userId,
        manual_score: score,
        teacher_comment: comment,
      },
      { onConflict: 'student_answer_id' }
    );

    await supabase
      .from('student_answers')
      .update({ score_awarded: score, is_correct: score > 0 })
      .eq('id', answerId);

    // Hitung ulang total skor attempt
    const { data: allAns } = await supabase
      .from('student_answers')
      .select('score_awarded')
      .eq('attempt_id', attemptId);

    const sumScore = (allAns || []).reduce((acc, row) => acc + Number(row.score_awarded || 0), 0);
    await supabase
      .from('student_attempts')
      .update({ total_score: sumScore, status: 'graded' })
      .eq('id', attemptId);

    alert('Penilaian uraian tersimpan!');
    loadTeacherData();
  };

  const approvedCount = students.filter((s) => s.users?.account_status === 'approved').length;
  const pendingCount = students.filter((s) => s.users?.account_status === 'pending').length;

  // Data Grafik Perbandingan Pretest vs Posttest
  const preScores = attempts.filter((a) => a.evaluationTitle.toLowerCase().includes('pretest')).map((a) => a.totalScore);
  const postScores = attempts.filter((a) => a.evaluationTitle.toLowerCase().includes('posttest')).map((a) => a.totalScore);
  const chartComparison = [
    {
      name: 'Pretest',
      rataRata: preScores.length ? Number((preScores.reduce((a, b) => a + b, 0) / preScores.length).toFixed(1)) : 0,
    },
    {
      name: 'Posttest',
      rataRata: postScores.length ? Number((postScores.reduce((a, b) => a + b, 0) / postScores.length).toFixed(1)) : 0,
    },
  ];

  const filteredStudents = students.filter(
    (s) =>
      s.full_name?.toLowerCase().includes(searchStudent.toLowerCase()) ||
      s.nisn?.includes(searchStudent)
  );

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      {/* Sidebar Guru */}
      <aside className="bg-white border-b md:border-b-0 md:border-r border-slate-200 md:w-64 shrink-0 p-4 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2.5 pb-4 border-b border-slate-100">
            <img src="/unsika.png" alt="UNSIKA" className="h-8 w-auto" />
            <div>
              <span className="font-extrabold text-sky-700 text-sm block">DASHBOARD GURU</span>
              <span className="text-[11px] text-slate-400">MATHFUNGSI Admin</span>
            </div>
          </div>

          <nav className="mt-4 space-y-1.5">
            {[
              { key: 'overview', label: 'Ringkasan & Grafik', icon: <BarChart3 className="w-4 h-4" /> },
              { key: 'students', label: `Manajemen Siswa (${pendingCount} Baru)`, icon: <Users className="w-4 h-4" /> },
              { key: 'resets', label: 'Reset Password Siswa', icon: <KeyRound className="w-4 h-4" /> },
              { key: 'access', label: 'Kontrol Misi & Evaluasi', icon: <Lock className="w-4 h-4" /> },
              { key: 'questions', label: 'Bank Soal & Versi', icon: <FilePlus2 className="w-4 h-4" /> },
              { key: 'grading', label: 'Hasil, Uraian & Laporan', icon: <ClipboardCheck className="w-4 h-4" /> },
            ].map((item) => (
              <button
                key={item.key}
                onClick={() => setActiveTab(item.key as TeacherTab)}
                className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl text-xs font-extrabold transition ${
                  activeTab === item.key ? 'bg-sky-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        <button
          onClick={onLogout}
          className="mt-6 flex items-center gap-2 px-3.5 py-2.5 rounded-2xl text-xs font-bold text-rose-600 hover:bg-rose-50"
        >
          <LogOut className="w-4 h-4" /> Keluar Guru
        </button>
      </aside>

      {/* Area Konten Guru */}
      <main className="flex-1 p-6 overflow-y-auto space-y-6">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <h1 className="text-xl font-extrabold text-slate-800">Ringkasan Pembelajaran Kelas</h1>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white p-4 rounded-3xl border border-slate-100">
                <p className="text-xs text-slate-500">Total Siswa Terdaftar</p>
                <p className="text-2xl font-extrabold text-slate-800 mt-1">{students.length}</p>
              </div>
              <div className="bg-white p-4 rounded-3xl border border-slate-100">
                <p className="text-xs text-slate-500">Akun Disetujui</p>
                <p className="text-2xl font-extrabold text-emerald-600 mt-1">{approvedCount}</p>
              </div>
              <div className="bg-white p-4 rounded-3xl border border-slate-100">
                <p className="text-xs text-slate-500">Menunggu Persetujuan</p>
                <p className="text-2xl font-extrabold text-amber-500 mt-1">{pendingCount}</p>
              </div>
              <div className="bg-white p-4 rounded-3xl border border-slate-100">
                <p className="text-xs text-slate-500">Total Pengerjaan Evaluasi</p>
                <p className="text-2xl font-extrabold text-indigo-600 mt-1">{attempts.length}</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-100">
              <h2 className="text-sm font-extrabold text-slate-800 mb-4">
                Perbandingan Rata-rata Pretest vs Posttest (Data Deskriptif)
              </h2>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartComparison}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis domain={[0, 100]} />
                    <Tooltip />
                    <Bar dataKey="rataRata" fill="#0284C7" radius={[12, 12, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'students' && (
          <div className="bg-white p-6 rounded-3xl border border-slate-100 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h2 className="text-lg font-extrabold text-slate-800">Persetujuan & Manajemen Akun Siswa</h2>
              <input
                type="text"
                value={searchStudent}
                onChange={(e) => setSearchStudent(e.target.value)}
                placeholder="Cari nama atau NISN..."
                className="px-4 py-2 rounded-2xl border border-slate-200 text-xs"
              />
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-600">
                  <tr>
                    <th className="p-3">NISN</th>
                    <th className="p-3">Nama Siswa</th>
                    <th className="p-3">Kelas</th>
                    <th className="p-3">XP</th>
                    <th className="p-3">Status</th>
                    <th className="p-3">Aksi Persetujuan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredStudents.map((st) => (
                    <tr key={st.id}>
                      <td className="p-3 font-mono">{st.nisn}</td>
                      <td className="p-3 font-bold text-slate-800">{st.full_name}</td>
                      <td className="p-3">{st.class_name}</td>
                      <td className="p-3 font-bold text-amber-600">{st.xp}</td>
                      <td className="p-3 uppercase font-bold">{st.users?.account_status}</td>
                      <td className="p-3 flex gap-1.5">
                        <button
                          onClick={() => handleStudentApproval(st.user_id, 'approved')}
                          className="px-2.5 py-1 rounded-xl bg-emerald-100 text-emerald-800 font-bold flex items-center gap-1"
                        >
                          <Check className="w-3.5 h-3.5" /> Setujui
                        </button>
                        <button
                          onClick={() => handleStudentApproval(st.user_id, 'disabled')}
                          className="px-2.5 py-1 rounded-xl bg-rose-100 text-rose-800 font-bold flex items-center gap-1"
                        >
                          <X className="w-3.5 h-3.5" /> Nonaktifkan
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'resets' && (
          <div className="bg-white p-6 rounded-3xl border border-slate-100 space-y-4">
            <h2 className="text-lg font-extrabold text-slate-800">Antrean Permintaan Reset Password Siswa</h2>
            {resetRequests.length === 0 ? (
              <p className="text-xs text-slate-500">Belum ada permintaan reset password.</p>
            ) : (
              resetRequests.map((req) => (
                <div key={req.id} className="p-4 rounded-2xl border border-slate-200 flex items-center justify-between">
                  <div>
                    <p className="font-bold text-sm text-slate-800">
                      {req.students?.full_name} (NISN: {req.students?.nisn} &bull; Kelas {req.students?.class_name})
                    </p>
                    <p className="text-xs text-slate-500">Status: {req.status}</p>
                  </div>
                  {req.status === 'pending' && (
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleResetApproval(req.id, 'approved')}
                        className="px-3 py-1.5 rounded-xl bg-emerald-500 text-white text-xs font-bold"
                      >
                        Setujui & Buat Token
                      </button>
                      <button
                        onClick={() => handleResetApproval(req.id, 'rejected')}
                        className="px-3 py-1.5 rounded-xl bg-rose-100 text-rose-700 text-xs font-bold"
                      >
                        Tolak
                      </button>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'access' && (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-3xl border border-slate-100 space-y-3">
              <h2 className="text-base font-extrabold text-slate-800">Kontrol Buka/Kunci Misi Sublevel</h2>
              {missions.map((m) => {
                const unlocked = accessControls.find(
                  (ac) => ac.target_type === 'mission' && ac.target_id === m.id && !ac.class_name && !ac.student_id
                )?.is_unlocked;
                return (
                  <div key={m.id} className="p-3 rounded-2xl border border-slate-100 flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-700">
                      Misi {m.sublevels?.sublevel_code}: {m.title}
                    </span>
                    <button
                      onClick={() => toggleAccessControl('mission', m.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-extrabold flex items-center gap-1 ${
                        unlocked ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {unlocked ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
                      {unlocked ? 'Terbuka' : 'Terkunci'}
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-100 space-y-3">
              <h2 className="text-base font-extrabold text-slate-800">Kontrol Pretest, Evaluasi Level & Posttest</h2>
              {evaluations.map((ev) => {
                const unlocked = accessControls.find(
                  (ac) => ac.target_type === 'evaluation' && ac.target_id === ev.id && !ac.class_name && !ac.student_id
                )?.is_unlocked;
                return (
                  <div key={ev.id} className="p-3 rounded-2xl border border-slate-100 flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-700">{ev.title}</span>
                    <button
                      onClick={() => toggleAccessControl('evaluation', ev.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-extrabold flex items-center gap-1 ${
                        unlocked ? 'bg-pink-100 text-pink-800' : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {unlocked ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
                      {unlocked ? 'Terbuka' : 'Terkunci'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 'questions' && (
          <div className="space-y-6">
            <form onSubmit={handleCreateQuestion} className="bg-white p-6 rounded-3xl border border-slate-100 space-y-4">
              <h2 className="text-lg font-extrabold text-slate-800">Tambah Butir Soal ke Bank Soal</h2>
              <div className="grid sm:grid-cols-4 gap-3 text-xs">
                <select
                  value={newSublevelId}
                  onChange={(e) => setNewSublevelId(Number(e.target.value))}
                  className="p-2.5 rounded-xl border border-slate-200"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((id) => (
                    <option key={id} value={id}>Sublevel ID #{id}</option>
                  ))}
                </select>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as any)}
                  className="p-2.5 rounded-xl border border-slate-200"
                >
                  <option value="practice">Latihan Mandiri</option>
                  <option value="evaluation">Evaluasi Level</option>
                  <option value="pretest">Pretest</option>
                  <option value="posttest">Posttest</option>
                </select>
                <select
                  value={newType}
                  onChange={(e) => setNewType(e.target.value as any)}
                  className="p-2.5 rounded-xl border border-slate-200"
                >
                  <option value="mcq">Pilihan Ganda</option>
                  <option value="short_answer">Isian Singkat</option>
                  <option value="essay">Uraian Kontekstual</option>
                </select>
                <select
                  value={newIndicator}
                  onChange={(e) => setNewIndicator(Number(e.target.value))}
                  className="p-2.5 rounded-xl border border-slate-200"
                >
                  <option value={1}>Indikator Numerasi 1</option>
                  <option value={2}>Indikator Numerasi 2</option>
                  <option value={3}>Indikator Numerasi 3</option>
                  <option value={4}>Indikator Numerasi 4</option>
                </select>
              </div>

              <textarea
                rows={3}
                value={newStem}
                onChange={(e) => setNewStem(e.target.value)}
                placeholder="Tulis konteks cerita dan pertanyaan matematika di sini..."
                className="w-full p-3.5 rounded-2xl border border-slate-200 text-sm"
              />

              {newType === 'mcq' && (
                <div className="grid sm:grid-cols-2 gap-2.5 text-xs">
                  <input value={optA} onChange={(e) => setOptA(e.target.value)} placeholder="Pilihan A" className="p-2.5 rounded-xl border" />
                  <input value={optB} onChange={(e) => setOptB(e.target.value)} placeholder="Pilihan B" className="p-2.5 rounded-xl border" />
                  <input value={optC} onChange={(e) => setOptC(e.target.value)} placeholder="Pilihan C" className="p-2.5 rounded-xl border" />
                  <input value={optD} onChange={(e) => setOptD(e.target.value)} placeholder="Pilihan D" className="p-2.5 rounded-xl border" />
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-3 text-xs">
                <input
                  value={newCorrectKey}
                  onChange={(e) => setNewCorrectKey(e.target.value)}
                  placeholder="Kunci Jawaban (misal: A atau 32000)"
                  className="p-2.5 rounded-xl border"
                />
                <input
                  value={newExplanation}
                  onChange={(e) => setNewExplanation(e.target.value)}
                  placeholder="Pembahasan / Rubrik Penilaian"
                  className="p-2.5 rounded-xl border"
                />
              </div>

              <button type="submit" className="px-5 py-2.5 rounded-2xl bg-sky-600 text-white text-xs font-extrabold">
                Simpan Soal Baru
              </button>
            </form>

            <div className="bg-white p-6 rounded-3xl border border-slate-100 space-y-2">
              <h3 className="text-sm font-extrabold text-slate-800">Daftar Soal Tersimpan ({questions.length} Butir)</h3>
              {questions.map((q) => (
                <div key={q.id} className="p-3 rounded-2xl bg-slate-50 text-xs flex justify-between items-center">
                  <span>
                    <strong>[{q.category.toUpperCase()} &bull; v{q.current_version}]</strong>{' '}
                    {q.question_versions?.[0]?.stem_text}
                  </span>
                  <span className="text-slate-500 font-bold">Indikator {q.numeracy_indicator}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'grading' && (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-3xl border border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-extrabold text-slate-800">Monitoring Hasil & Ekspor Laporan</h2>
                <p className="text-xs text-slate-500">Unduh laporan PDF atau rekap Excel 5-Sheet untuk analisis penelitian.</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => downloadClassPdfReport('VIII-A', 'Rekap Evaluasi', attempts)}
                  className="px-4 py-2 rounded-2xl bg-rose-500 text-white text-xs font-extrabold flex items-center gap-1.5"
                >
                  <FileText className="w-4 h-4" /> PDF Kelas
                </button>
                <button
                  onClick={() => exportExcelFiveSheets(attempts)}
                  className="px-4 py-2 rounded-2xl bg-emerald-600 text-white text-xs font-extrabold flex items-center gap-1.5"
                >
                  <FileSpreadsheet className="w-4 h-4" /> Ekspor Excel (5 Sheet)
                </button>
              </div>
            </div>

            {rawAttempts.map((att, idx) => (
              <div key={att.id} className="bg-white p-6 rounded-3xl border border-slate-100 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div>
                    <p className="font-extrabold text-slate-800">
                      {att.students?.full_name} ({att.students?.nisn}) &mdash; {att.evaluations?.title}
                    </p>
                    <p className="text-xs text-slate-500">Skor Total: {att.total_score} &bull; Status: {att.status}</p>
                  </div>
                  {attempts[idx] && (
                    <button
                      onClick={() => downloadStudentPdfReport(attempts[idx])}
                      className="px-3 py-1.5 rounded-xl bg-sky-100 text-sky-800 text-xs font-bold"
                    >
                      Unduh PDF Individu
                    </button>
                  )}
                </div>

                {/* Koreksi Manual Khusus Soal Uraian */}
                {(att.student_answers || [])
                  .filter((a: any) => a.question_versions?.questions?.question_type === 'essay')
                  .map((ans: any) => (
                    <div key={ans.id} className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-2 text-xs">
                      <p className="font-bold text-slate-800">Soal Uraian: {ans.question_versions?.stem_text}</p>
                      <p className="bg-white p-3 rounded-xl text-slate-700">
                        <strong>Jawaban Siswa:</strong> {ans.answer_json?.value || '(Kosong)'}
                      </p>
                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        <input
                          type="number"
                          min={0}
                          max={20}
                          placeholder="Skor"
                          value={essayScores[ans.id] ?? ans.score_awarded ?? 0}
                          onChange={(e) =>
                            setEssayScores((prev) => ({ ...prev, [ans.id]: Number(e.target.value) }))
                          }
                          className="w-20 p-2 rounded-xl border bg-white font-bold"
                        />
                        <input
                          type="text"
                          placeholder="Komentar umpan balik guru..."
                          value={essayComments[ans.id] ?? ''}
                          onChange={(e) =>
                            setEssayComments((prev) => ({ ...prev, [ans.id]: e.target.value }))
                          }
                          className="flex-1 p-2 rounded-xl border bg-white"
                        />
                        <button
                          onClick={() => handleGradeEssay(ans.id, att.id)}
                          className="px-3.5 py-2 rounded-xl bg-amber-500 text-white font-extrabold"
                        >
                          Simpan Nilai
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};