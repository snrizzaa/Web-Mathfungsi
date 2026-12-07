import { useState } from 'react';
import { isCorrect } from '../lib/api';
import { Button, Card, Badge } from './UI';
import { TYPE_LABEL, INDICATORS } from '../lib/utils';

export default function QuizRunner({ questions, onFinish, submitLabel = 'Periksa Jawaban', showExplain = true }) {
  const [answers, setAnswers] = useState({});
  const [checked, setChecked] = useState(false);

  const set = (id, v) => !checked && setAnswers(a => ({ ...a, [id]: v }));
  const toggleMcq = (id, i) => {
    if (checked) return;
    const cur = answers[id] || [];
    setAnswers(a => ({ ...a, [id]: cur.includes(i) ? cur.filter(x => x !== i) : [...cur, i].sort() }));
  };

  const scored = questions.filter(q => q.type !== 'essay');
  const earned = scored.reduce((s, q) => s + (isCorrect(q, answers[q.id]) ? (q.weight || 1) : 0), 0);
  const max = scored.reduce((s, q) => s + (q.weight || 1), 0);
  const percent = max ? Math.round(earned / max * 100) : 0;

  return (
    <div className="space-y-5">
      {questions.map((q, idx) => {
        const ok = checked ? isCorrect(q, answers[q.id]) : null;
        return (
          <Card key={q.id} className={`border-2 ${checked ? (ok ? 'border-emerald-200' : 'border-rose-200') : 'border-transparent'}`}>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <Badge tone="blue">Soal {idx + 1}</Badge>
              <Badge tone="purple">{TYPE_LABEL[q.type]}</Badge>
              <Badge tone="amber">{q.difficulty}</Badge>
              <Badge tone="green">Indikator {q.indicator}</Badge>
            </div>
            <p className="font-bold text-softblue-900 mb-3 whitespace-pre-line">{q.question}</p>

            {q.type === 'mc' && (
              <div className="space-y-2">
                {q.options.map((o, i) => (
                  <label key={i} className={`flex items-center gap-3 p-3 rounded-2xl border-2 cursor-pointer transition
                    ${answers[q.id] === i ? 'border-softblue-400 bg-softblue-50' : 'border-softblue-100 hover:border-softblue-200'}`}>
                    <input type="radio" name={q.id} checked={answers[q.id] === i} onChange={() => set(q.id, i)} className="accent-softblue-500" />
                    <span className="text-sm">{String.fromCharCode(65 + i)}. {o}</span>
                  </label>
                ))}
              </div>
            )}

            {q.type === 'mcq' && (
              <div className="space-y-2">
                <p className="text-xs font-bold text-softblue-500 mb-1">Pilih lebih dari satu jawaban bila perlu.</p>
                {q.options.map((o, i) => (
                  <label key={i} className={`flex items-center gap-3 p-3 rounded-2xl border-2 cursor-pointer transition
                    ${(answers[q.id] || []).includes(i) ? 'border-softblue-400 bg-softblue-50' : 'border-softblue-100 hover:border-softblue-200'}`}>
                    <input type="checkbox" checked={(answers[q.id] || []).includes(i)} onChange={() => toggleMcq(q.id, i)} className="accent-softblue-500" />
                    <span className="text-sm">{String.fromCharCode(65 + i)}. {o}</span>
                  </label>
                ))}
              </div>
            )}

            {(q.type === 'short' || q.type === 'essay') && (
              q.type === 'short'
                ? <input value={answers[q.id] || ''} onChange={e => set(q.id, e.target.value)} disabled={checked}
                    className="w-full rounded-2xl border-2 border-softblue-100 focus:border-softblue-400 outline-none px-4 py-2.5" placeholder="Tulis jawaban singkat..." />
                : <textarea value={answers[q.id] || ''} onChange={e => set(q.id, e.target.value)} disabled={checked} rows={4}
                    className="w-full rounded-2xl border-2 border-softblue-100 focus:border-softblue-400 outline-none px-4 py-2.5" placeholder="Tulis jawabanmu..." />
            )}

            {checked && showExplain && (
              <div className={`mt-3 rounded-2xl p-4 text-sm ${ok ? 'bg-emerald-50' : 'bg-rose-50'}`}>
                <p className="font-extrabold mb-1">{q.type === 'essay' ? 'Jawaban uraian akan dinilai guru.' : ok ? '✅ Benar!' : '❌ Belum tepat.'}</p>
                {q.type !== 'essay' && <p className="mb-1"><b>Kunci:</b> {
                  q.type === 'mc' ? q.options[q.answer]
                  : q.type === 'mcq' ? q.answer.map(i => q.options[i]).join(' ; ')
                  : (Array.isArray(q.answer) ? q.answer[0] : q.answer)
                }</p>}
                <p className="text-softblue-700">{q.explanation}</p>
              </div>
            )}
          </Card>
        );
      })}

      {!checked ? (
        <Button onClick={() => { setChecked(true); onFinish?.({ answers, earned, max, percent }); }} className="w-full">
          {submitLabel}
        </Button>
      ) : (
        <div className="space-y-4">
          <Card className="text-center bg-softblue-50">
            <p className="text-sm font-bold text-softblue-600">Skor latihan (soal objektif)</p>
            <p className="text-5xl font-extrabold text-softblue-700 my-2">{percent}</p>
            <p className="text-sm text-softblue-600">{earned} dari {max} poin</p>
          </Card>
          <Button variant="soft" className="w-full" onClick={() => { setChecked(false); setAnswers({}); }}>
            Coba Lagi
          </Button>
        </div>
      )}
    </div>
  );
}