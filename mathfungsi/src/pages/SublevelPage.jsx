import { useMemo, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { findSublevel, LEVELS } from '../lib/content/levels';
import * as api from '../lib/api';
import { useAuth } from '../lib/auth';
import { Card, Button, Badge, Progress, Empty } from '../components/UI';
import CartesianGraph from '../components/CartesianGraph';
import QuizRunner from '../components/QuizRunner';
import { INDICATORS } from '../lib/utils';

const STEPS = ['Cerita', 'Eksplorasi', 'Materi', 'Contoh Soal', 'Latihan', 'Misi'];

function Blocks({ blocks }) {
  return (
    <div className="space-y-3">
      {blocks.map((b, i) => {
        if (b.t === 'h') return <h3 key={i} className="text-lg font-extrabold text-softblue-800 mt-4">{b.v}</h3>;
        if (b.t === 'p') return <p key={i} className="text-softblue-700 leading-relaxed">{b.v}</p>;
        if (b.t === 'formula') return <div key={i} className="rounded-2xl bg-softblue-50 border-l-4 border-softblue-400 px-4 py-3 font-extrabold text-softblue-800 font-mono">{b.v}</div>;
        if (b.t === 'note') return <div key={i} className="rounded-2xl bg-amber-50 border-l-4 border-amber-400 px-4 py-3 text-sm text-amber-800 font-semibold">{b.v}</div>;
        if (b.t === 'ul') return <ul key={i} className="list-disc pl-5 space-y-1 text-softblue-700">{b.v.map((x, j) => <li key={j}>{x}</li>)}</ul>;
        if (b.t === 'table') return (
          <div key={i} className="overflow-x-auto">
            <table className="min-w-full text-sm border-collapse">
              <thead><tr>{b.v.head.map((h, j) => <th key={j} className="bg-softblue-100 text-softblue-800 font-extrabold px-3 py-2 text-left border border-softblue-200">{h}</th>)}</tr></thead>
              <tbody>{b.v.rows.map((r, j) => <tr key={j}>{r.map((c, k) => <td key={k} className="px-3 py-2 border border-softblue-100 text-softblue-700">{c}</td>)}</tr>)}</tbody>
            </table>
          </div>
        );
        if (b.t === 'graph') return <CartesianGraph key={i} equation={b.v.equation || 'y=2x+1'} showControls={false} />;
        return null;
      })}
    </div>
  );
}

export default function SublevelPage() {
  const { levelId, subId } = useParams();
  const { user } = useAuth();
  const nav = useNavigate();
  const [step, setStep] = useState(0);

  const found = findSublevel(subId);
  const level = useMemo(() => LEVELS.find(l => String(l.id) === String(levelId)), [levelId]);
  if (!found || !level) return <Empty text="Sublevel tidak ditemukan." />;
  const sub = found.sublevel;

  const practiceQs = api.questionsForSublevel(sub.id);
  const missionOpen = api.isOpen(`mission:${sub.id}`);
  const approved = user?.status === 'approved';
  const prog = user ? api.getProgress(user.id) : { sublevels:{}, missions:{} };

  const goNext = () => {
    if (step === 4) api.markPracticeDone(user.id, sub.id, 0);
    if (step < STEPS.length - 1) setStep(s => s + 1);
    else api.markSublevelDone(user.id, sub.id);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <Link to="/siswa" className="text-sm font-bold text-softblue-500 hover:underline">← Kembali ke peta</Link>
        <Badge tone="blue">Level {level.id} · {level.title}</Badge>
      </div>

      <Card>
        <p className="text-xs font-extrabold text-softblue-400">SUBLEVEL {sub.id}</p>
        <h1 className="text-2xl font-extrabold text-softblue-900">{sub.title}</h1>
        <p className="text-sm text-softblue-600 mt-1">{sub.objective}</p>
        <div className="mt-4"><Progress value={((step + 1) / STEPS.length) * 100} /></div>
        <div className="flex flex-wrap gap-1.5 mt-3">
          {STEPS.map((s, i) => (
            <button key={s} onClick={() => setStep(i)}
              className={`px-3 py-1.5 rounded-full text-xs font-extrabold transition
                ${i === step ? 'bg-softblue-500 text-white' : i < step ? 'bg-emerald-100 text-emerald-700' : 'bg-softblue-50 text-softblue-500'}`}>
              {i + 1}. {s}
            </button>
          ))}
        </div>
      </Card>

      {step === 0 && (
        <Card>
          <h2 className="text-xl font-extrabold text-softblue-800 mb-3">Cerita</h2>
          <div className="flex gap-4 items-start">
            <div className="text-4xl">{level.emoji}</div>
            <p className="text-softblue-700 leading-relaxed italic">"{sub.story}"</p>
          </div>
          <p className="mt-3 text-sm font-bold text-softblue-500">— {level.character}</p>
        </Card>
      )}

      {step === 1 && (
        <Card>
          <h2 className="text-xl font-extrabold text-softblue-800 mb-3">Eksplorasi</h2>
          <p className="text-softblue-700 mb-4">{sub.exploration.prompt}</p>
          {sub.exploration.table && (
            <div className="overflow-x-auto mb-4">
              <table className="min-w-full text-sm border-collapse">
                <thead><tr>{sub.exploration.table.head.map((h, i) => <th key={i} className="bg-softblue-100 text-softblue-800 font-extrabold px-3 py-2 border border-softblue-200 text-left">{h}</th>)}</tr></thead>
                <tbody>{sub.exploration.table.rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} className="px-3 py-2 border border-softblue-100 text-softblue-700">{c}</td>)}</tr>)}</tbody>
              </table>
            </div>
          )}
          {sub.exploration.graph && <CartesianGraph equation="y=2x+1" initialPoints={sub.exploration.graph.points || []} showControls={false} />}
          <ul className="space-y-2 mt-4">
            {sub.exploration.questions.map((q, i) => (
              <li key={i} className="rounded-2xl bg-softblue-50 px-4 py-3 text-sm font-semibold text-softblue-700">❓ {q}</li>
            ))}
          </ul>
        </Card>
      )}

      {step === 2 && (
        <Card>
          <h2 className="text-xl font-extrabold text-softblue-800 mb-2">Materi</h2>
          <Blocks blocks={sub.material} />
        </Card>
      )}

      {step === 3 && (
        <Card>
          <h2 className="text-xl font-extrabold text-softblue-800 mb-3">Contoh Soal</h2>
          {sub.examples.map((ex, i) => (
            <div key={i} className="rounded-2xl bg-softblue-50 p-4 mb-3">
              <p className="text-sm"><b>Diketahui:</b> {ex.known}</p>
              <p className="text-sm mt-1"><b>Ditanya:</b> {ex.asked}</p>
              <ol className="list-decimal pl-5 mt-2 space-y-1 text-sm text-softblue-700">
                {ex.steps.map((s, j) => <li key={j}>{s}</li>)}
              </ol>
              <p className="mt-2 text-sm font-extrabold text-emerald-700">Jawaban: {ex.answer}</p>
              <p className="text-sm text-softblue-600 mt-1"><b>Interpretasi:</b> {ex.interpret}</p>
            </div>
          ))}
        </Card>
      )}

      {step === 4 && (
        <div>
          <Card className="mb-4">
            <h2 className="text-xl font-extrabold text-softblue-800 mb-1">Latihan</h2>
            <p className="text-sm text-softblue-600">Kerjakan soal berikut. Kamu bisa mengulanginya kapan saja.</p>
          </Card>
          {practiceQs.length === 0
            ? <Empty text="Belum ada soal latihan untuk sublevel ini." />
            : <QuizRunner questions={practiceQs} onFinish={({ percent }) => user && api.markPracticeDone(user.id, sub.id, percent)} />}
        </div>
      )}

      {step === 5 && (
        <Card>
          <h2 className="text-xl font-extrabold text-softblue-800 mb-2">Misi</h2>
          {!user && (
            <p className="text-sm font-bold text-amber-700 bg-amber-50 rounded-2xl px-4 py-3">
              Misi memerlukan login. <Link to="/login" className="underline">Masuk di sini</Link>.
            </p>
          )}
          {user && !approved && (
            <p className="text-sm font-bold text-amber-700 bg-amber-50 rounded-2xl px-4 py-3">
              Akunmu belum disetujui guru. Misi akan terbuka setelah persetujuan.
            </p>
          )}
          {user && approved && !missionOpen && (
            <p className="text-sm font-bold text-rose-600 bg-rose-50 rounded-2xl px-4 py-3">
              Misi ini masih dikunci oleh guru. Coba lagi nanti.
            </p>
          )}
          {user && approved && missionOpen && (
            prog.missions?.[sub.id]?.status === 'done'
              ? <div className="rounded-2xl bg-emerald-50 p-4 text-emerald-800 font-bold">
                  ✅ Misi sublevel ini sudah kamu selesaikan. Skor terbaik: {prog.missions[sub.id].score}
                </div>
              : <MissionBox sub={sub} user={user} onDone={(score) => api.markMissionDone(user.id, sub.id, score)} />
          )}
        </Card>
      )}

      <div className="flex justify-between gap-3">
        <Button variant="soft" disabled={step === 0} onClick={() => setStep(s => s - 1)}>← Sebelumnya</Button>
        {user
          ? <Button onClick={goNext} disabled={step === STEPS.length - 1}>{step === STEPS.length - 1 ? 'Tandai Selesai' : 'Selanjutnya →'}</Button>
          : <Button variant="ghost" onClick={() => nav('/login')}>Masuk untuk melanjutkan →</Button>}
      </div>
    </div>
  );
}

function MissionBox({ sub, user, onDone }) {
  const [ans, setAns] = useState('');
  const [done, setDone] = useState(false);
  const missionQs = useMemo(() => {
    const all = api.questionsForSublevel(sub.id);
    return all.filter(q => q.type === 'essay' || q.difficulty === 'sulit').slice(0, 1);
  }, [sub.id]);

  if (missionQs.length === 0) return <p className="text-sm text-softblue-600">Misi belum tersedia.</p>;
  const q = missionQs[0];

  return (
    <div className="space-y-3">
      <div className="rounded-2xl bg-softblue-50 p-4">
        <p className="text-xs font-extrabold text-softblue-400 mb-1">MISI KONTEKSTUAL</p>
        <p className="font-bold text-softblue-800 whitespace-pre-line">{q.question}</p>
      </div>
      <textarea rows={4} value={ans} onChange={e => setAns(e.target.value)} disabled={done}
        className="w-full rounded-2xl border-2 border-softblue-100 focus:border-softblue-400 outline-none px-4 py-3"
        placeholder="Tulis jawaban misimu..." />
      {!done ? (
        <Button disabled={ans.trim().length < 10} onClick={() => { setDone(true); onDone(100); }}>
          Kirim Misi (+50 XP)
        </Button>
      ) : (
        <div className="rounded-2xl bg-emerald-50 p-4 text-sm text-emerald-800">
          <p className="font-extrabold">🎉 Misi terkirim! +50 XP</p>
          <p className="mt-1"><b>Pembahasan:</b> {q.explanation}</p>
        </div>
      )}
    </div>
  );
}