import { useMemo, useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../lib/auth';
import * as api from '../lib/api';
import { LEVELS } from '../lib/content/levels';
import { Card, Button, Badge, Empty } from '../components/UI';
import QuizRunner from '../components/QuizRunner';
import { fmtDur, fmtDate } from '../lib/utils';

export function EvaluationList() {
  const { user } = useAuth();
  const nav = useNavigate();
  const items = [
    { key:'eval:pretest', label:'Pretest', desc:'Kemampuan awal literasi numerasi' },
    ...LEVELS.map(l => ({ key:`eval:${l.id}`, label:`Evaluasi Level ${l.id}`, desc:l.title })),
    { key:'eval:posttest', label:'Posttest', desc:'Kemampuan akhir literasi numerasi' }
  ];
  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <h1 className="text-2xl font-extrabold text-softblue-900">Evaluasi</h1>
      <p className="text-sm text-softblue-600 font-semibold">
        Evaluasi hanya dapat dikerjakan setelah guru membuka aksesnya. Jawaban tidak ditampilkan sebelum diizinkan guru.
      </p>
      {items.map(it => {
        const open = api.isOpen(it.key);
        const tries = api.attemptsFor(user.id, it.key);
        const acc = api.getAccess()[it.key] || {};
        return (
          <Card key={it.key}>
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex-1">
                <h3 className="font-extrabold text-softblue-800">{it.label}</h3>
                <p className="text-sm text-softblue-600">{it.desc}</p>
                <p className="text-xs text-softblue-400 font-bold mt-1">
                  Durasi {acc.duration || '-'} menit · Maks {acc.maxAttempts || '-'} percobaan · Percobaanmu {tries.length}
                </p>
              </div>
              {open ? <Button onClick={() => nav(`/siswa/evaluasi/${it.key.replace('eval:', '')}`)}>Kerjakan</Button>
                    : <Badge tone="red">Terkunci</Badge>}
            </div>
          </Card>
        );
      })}
    </div>
  );
}

export default function EvaluationPage() {
  const { evalId } = useParams();
  const { user } = useAuth();
  const nav = useNavigate();
  const key = `eval:${evalId}`;
  const acc = api.getAccess()[key] || {};
  const [attempt, setAttempt] = useState(null);
  const [start, setStart] = useState(null);
  const [now, setNow] = useState(Date.now());
  const [finished, setFinished] = useState(null);

  const questions = useMemo(() => api.questionsForEval(evalId), [evalId]);

  useEffect(() => {
    if (!attempt) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [attempt]);

  useEffect(() => {
    if (!attempt || finished) return;
    const limit = (acc.duration || 40) * 60 * 1000;
    if (now - start >= limit) handleSubmit();
  }, [now]);

  const begin = () => {
    const r = api.startAttempt(user.id, key, questions);
    if (r.error) return alert(r.error);
    setAttempt(r.attempt); setStart(Date.now()); setNow(Date.now());
  };

  const handleSubmit = (answers = {}) => {
    const a = api.submitAttempt(attempt.id, answers, Date.now() - start);
    setFinished(a);
  };

  if (user.status !== 'approved') return <Empty text="Akunmu belum disetujui guru." />;
  if (!api.isOpen(key)) return <Empty text="Evaluasi ini sedang dikunci oleh guru." />;
  if (questions.length === 0) return <Empty text="Soal evaluasi belum tersedia." />;

  const remain = attempt ? Math.max(0, (acc.duration || 40) * 60000 - (now - start)) : 0;

  if (finished) {
    return (
      <div className="max-w-2xl mx-auto">
        <Card className="text-center">
          <p className="text-5xl mb-2">🎉</p>
          <h1 className="text-2xl font-extrabold text-softblue-800">Evaluasi Terkirim</h1>
          <p className="text-sm text-softblue-600 mt-1">Jawabanmu sudah tersimpan.</p>
          <p className="text-5xl font-extrabold text-softblue-600 my-4">{finished.totalScore}</p>
          <p className="text-sm text-softblue-500 font-bold">
            {finished.hasEssay ? 'Sebagian soal uraian menunggu penilaian guru.' : 'Nilai selesai dihitung otomatis.'}
          </p>
          <div className="mt-5 flex gap-2 justify-center">
            <Button variant="soft" onClick={() => nav('/siswa/riwayat')}>Riwayat Belajar</Button>
            <Button onClick={() => nav('/siswa/evaluasi')}>Kembali</Button>
          </div>
        </Card>
      </div>
    );
  }

  if (!attempt) {
    return (
      <div className="max-w-xl mx-auto">
        <Card>
          <h1 className="text-xl font-extrabold text-softblue-800 mb-2">
            {evalId === 'pretest' ? 'Pretest' : evalId === 'posttest' ? 'Posttest' : `Evaluasi Level ${evalId}`}
          </h1>
          <ul className="text-sm text-softblue-700 space-y-1.5 mb-5">
            <li>• Jumlah soal: <b>{questions.length}</b></li>
            <li>• Durasi: <b>{acc.duration || 40} menit</b></li>
            <li>• Batas percobaan: <b>{acc.maxAttempts || 2}</b></li>
            <li>• Nilai minimum: <b>{acc.minScore || 70}</b></li>
          </ul>
          <p className="text-sm text-amber-700 bg-amber-50 rounded-2xl px-4 py-3 mb-4 font-semibold">
            Setelah dimulai, waktu akan berjalan dan jawaban dikirim otomatis saat waktu habis.
          </p>
          <Button className="w-full" onClick={begin}>Mulai Evaluasi</Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-4">
      <Card className="sticky top-20 z-30 flex items-center justify-between">
        <div>
          <p className="text-xs font-extrabold text-softblue-400">SISA WAKTU</p>
          <p className={`text-2xl font-extrabold ${remain < 60000 ? 'text-rose-500' : 'text-softblue-700'}`}>
            {String(Math.floor(remain / 60000)).padStart(2, '0')}:{String(Math.floor((remain % 60000) / 1000)).padStart(2, '0')}
          </p>
        </div>
        <Button variant="danger" onClick={() => { if (confirm('Kirim jawaban sekarang?')) handleSubmit(attempt.answers); }}>
          Kumpulkan
        </Button>
      </Card>
      <QuizRunner
        questions={questions}
        submitLabel="Kumpulkan Jawaban"
        showExplain={false}
        onFinish={({ answers }) => handleSubmit(answers)}
      />
    </div>
  );
}