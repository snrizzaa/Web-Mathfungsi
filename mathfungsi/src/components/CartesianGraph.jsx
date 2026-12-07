import { useMemo, useState } from 'react';

function parseLinear(input) {
  let s = String(input).toLowerCase().replace(/\s/g, '').replace(/^y=/, '');
  if (!s) return null;
  s = s.replace(/(^|[+-])x/g, '$11x');
  const terms = s.match(/[+-]?[^+-]+/g);
  if (!terms) return null;
  let a = 0, b = 0;
  for (const t of terms) {
    if (t.includes('x')) {
      const n = t.replace('x', '');
      const v = n === '' || n === '+' ? 1 : n === '-' ? -1 : parseFloat(n);
      if (isNaN(v)) return null;
      a += v;
    } else {
      const v = parseFloat(t);
      if (isNaN(v)) return null;
      b += v;
    }
  }
  return { a, b };
}

export default function CartesianGraph({
  equation: initial = 'y=2x+1', width = 460, height = 460,
  range = 10, showControls = true, initialPoints = []
}) {
  const [eq, setEq] = useState(initial);
  const [pts, setPts] = useState(initialPoints);
  const [px, setPx] = useState('');
  const [py, setPy] = useState('');
  const parsed = useMemo(() => parseLinear(eq), [eq]);

  const R = range, S = Math.min(width, height), pad = 26;
  const span = S - pad * 2;
  const toX = (x) => pad + ((x + R) / (2 * R)) * span;
  const toY = (y) => pad + ((R - y) / (2 * R)) * span;

  const ticks = [];
  for (let i = -R; i <= R; i++) ticks.push(i);

  // table of values
  const table = useMemo(() => {
    if (!parsed) return [];
    return [-3, -2, -1, 0, 1, 2, 3].map(x => ({ x, y: parsed.a * x + parsed.b }));
  }, [parsed]);

  const linePts = parsed
    ? { x1: toX(-R), y1: toY(parsed.a * -R + parsed.b), x2: toX(R), y2: toY(parsed.a * R + parsed.b) }
    : null;

  const grad = parsed ? parsed.a : null;

  return (
    <div className="space-y-4">
      {showControls && (
        <div className="grid sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-bold text-softblue-800 mb-1">Persamaan (contoh: y = 2x + 1)</label>
            <input value={eq} onChange={e => setEq(e.target.value)}
              className="w-full rounded-2xl border-2 border-softblue-100 focus:border-softblue-400 outline-none px-4 py-2" />
            <p className={`mt-1 text-xs font-bold ${parsed ? 'text-emerald-600' : 'text-rose-500'}`}>
              {parsed ? `Terbaca: y = ${parsed.a}x ${parsed.b >= 0 ? '+' : '−'} ${Math.abs(parsed.b)}` : 'Format belum valid'}
            </p>
          </div>
          <div>
            <label className="block text-sm font-bold text-softblue-800 mb-1">Tambah titik (x, y)</label>
            <div className="flex gap-2">
              <input value={px} onChange={e => setPx(e.target.value)} placeholder="x" className="w-20 rounded-xl border-2 border-softblue-100 px-3 py-2 outline-none" />
              <input value={py} onChange={e => setPy(e.target.value)} placeholder="y" className="w-20 rounded-xl border-2 border-softblue-100 px-3 py-2 outline-none" />
              <button onClick={() => {
                const a = parseFloat(px), b = parseFloat(py);
                if (!isNaN(a) && !isNaN(b)) { setPts(p => [...p, [a, b]]); setPx(''); setPy(''); }
              }} className="rounded-xl bg-softblue-500 text-white px-4 font-bold">+</button>
              <button onClick={() => setPts([])} className="rounded-xl bg-softblue-100 text-softblue-700 px-3 font-bold">Reset</button>
            </div>
          </div>
        </div>
      )}

      <div className="overflow-x-auto">
        <svg viewBox={`0 0 ${S} ${S}`} width="100%" style={{ maxWidth: S, display:'block' }} className="rounded-2xl bg-white">
          {/* grid */}
          {ticks.map(i => (
            <g key={`g${i}`}>
              <line x1={toX(i)} y1={pad} x2={toX(i)} y2={S - pad} stroke="#eef2ff" strokeWidth="1" />
              <line x1={pad} y1={toY(i)} x2={S - pad} y2={toY(i)} stroke="#eef2ff" strokeWidth="1" />
            </g>
          ))}
          {/* axes */}
          <line x1={pad} y1={toY(0)} x2={S - pad} y2={toY(0)} stroke="#3657d6" strokeWidth="2" />
          <line x1={toX(0)} y1={pad} x2={toX(0)} y2={S - pad} stroke="#3657d6" strokeWidth="2" />
          {/* axis labels */}
          {ticks.filter(i => i !== 0 && i % 2 === 0).map(i => (
            <g key={`t${i}`}>
              <text x={toX(i)} y={toY(0) + 14} fontSize="9" textAnchor="middle" fill="#6a94fa">{i}</text>
              <text x={toX(0) - 12} y={toY(i) + 3} fontSize="9" textAnchor="middle" fill="#6a94fa">{i}</text>
            </g>
          ))}
          <text x={S - pad + 4} y={toY(0) + 4} fontSize="11" fontWeight="700" fill="#3657d6">x</text>
          <text x={toX(0) + 6} y={pad - 6} fontSize="11" fontWeight="700" fill="#3657d6">y</text>
          <text x={toX(0) - 12} y={toY(0) + 14} fontSize="9" fill="#3657d6">0</text>

          {/* line */}
          {linePts && (
            <line x1={linePts.x1} y1={linePts.y1} x2={linePts.x2} y2={linePts.y2}
              stroke="#4a76ef" strokeWidth="2.6" strokeLinecap="round" />
          )}
          {/* table points */}
          {parsed && table.map(t => (
            Math.abs(t.y) <= R && t.x >= -R && t.x <= R ? (
              <circle key={`tp${t.x}`} cx={toX(t.x)} cy={toY(t.y)} r="3.6" fill="#ff8a65" stroke="#fff" strokeWidth="1.2" />
            ) : null
          ))}
          {/* user points */}
          {pts.map(([x, y], i) => (
            Math.abs(x) <= R && Math.abs(y) <= R ? (
              <g key={`up${i}`}>
                <circle cx={toX(x)} cy={toY(y)} r="5" fill="#7c4dff" stroke="#fff" strokeWidth="1.6" />
                <text x={toX(x) + 8} y={toY(y) - 6} fontSize="10" fontWeight="700" fill="#5a34c4">({x}, {y})</text>
              </g>
            ) : null
          ))}
        </svg>
      </div>

      {parsed && (
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="rounded-2xl bg-softblue-50 p-4">
            <p className="font-extrabold text-softblue-800 mb-2 text-sm">Tabel Nilai</p>
            <table className="w-full text-sm">
              <thead><tr className="text-softblue-600"><th className="text-left font-bold py-1">x</th>{table.map(t => <th key={t.x} className="font-bold py-1">{t.x}</th>)}</tr></thead>
              <tbody><tr className="border-t border-softblue-200"><td className="text-left font-bold text-softblue-600 py-1">y</td>{table.map(t => <td key={t.x} className="py-1">{t.y}</td>)}</tr></tbody>
            </table>
          </div>
          <div className="rounded-2xl bg-emerald-50 p-4 text-sm space-y-1">
            <p className="font-extrabold text-emerald-800 mb-1">Interpretasi</p>
            <p>Gradien (m) = <b>{grad}</b> → setiap x bertambah 1, y {grad >= 0 ? 'bertambah' : 'berkurang'} {Math.abs(grad)}.</p>
            <p>Titik potong sumbu Y = <b>(0, {parsed.b})</b></p>
            <p>Titik potong sumbu X = <b>{parsed.a !== 0 ? `(${(-parsed.b / parsed.a).toFixed(2)}, 0)` : 'tidak ada (garis horizontal)'}</b></p>
          </div>
        </div>
      )}
    </div>
  );
}