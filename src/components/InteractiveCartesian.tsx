// src/components/InteractiveCartesian.tsx
import React, { useState, useMemo } from 'react';

export const InteractiveCartesian: React.FC = () => {
  const [m, setM] = useState<number>(2);
  const [c, setC] = useState<number>(1);
  const [customX, setCustomX] = useState<number>(2);

  // Domain tabel nilai x dari -3 sampai 3
  const xValues = [-3, -2, -1, 0, 1, 2, 3];
  const tableData = useMemo(
    () =>
      xValues.map((x) => ({
        x,
        y: Number((m * x + c).toFixed(2)),
      })),
    [m, c]
  );

  // Konversi koordinat Kartesius [-8..8] ke SVG [0..400]
  const size = 400;
  const range = 8;
  const step = size / (range * 2);
  const toSvgX = (x: number) => size / 2 + x * step;
  const toSvgY = (y: number) => size / 2 - y * step;

  // Titik ujung garis lurus pada batas bidang [-8, 8]
  const x1 = -range;
  const y1 = m * x1 + c;
  const x2 = range;
  const y2 = m * x2 + c;

  const customY = Number((m * customX + c).toFixed(2));

  const interpretasiGradien =
    m > 0
      ? `Gradien positif (m = ${m}): Garis naik dari kiri ke kanan. Setiap x bertambah 1 satuan, y naik ${m} satuan.`
      : m < 0
      ? `Gradien negatif (m = ${m}): Garis turun dari kiri ke kanan. Setiap x bertambah 1 satuan, y turun ${Math.abs(m)} satuan.`
      : `Gradien nol (m = 0): Garis mendatar sejajar sumbu X dengan nilai tetap y = ${c}.`;

  return (
    <div className="bg-white rounded-3xl p-6 shadow-md border border-sky-100 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-sky-600 bg-sky-50 px-3 py-1 rounded-full">
            Laboratorium Grafik Interaktif
          </span>
          <h3 className="text-xl font-bold text-slate-800 mt-2">
            Eksplorasi Persamaan: <span className="text-indigo-600">y = {m}x {c >= 0 ? `+ ${c}` : `- ${Math.abs(c)}`}</span>
          </h3>
        </div>

        {/* Kontrol Persamaan */}
        <div className="flex flex-wrap items-center gap-3 bg-slate-50 p-3 rounded-2xl">
          <label className="flex items-center gap-2 text-sm font-semibold text-slate-700">
            Gradien (m):
            <input
              type="number"
              step="0.5"
              min="-6"
              max="6"
              value={m}
              onChange={(e) => setM(Number(e.target.value) || 0)}
              className="w-20 px-3 py-1.5 rounded-xl border border-slate-300 bg-white text-center font-bold text-indigo-600"
            />
          </label>
          <label className="flex items-center gap-2 text-sm font-semibold text-slate-700">
            Konstanta (c):
            <input
              type="number"
              step="1"
              min="-7"
              max="7"
              value={c}
              onChange={(e) => setC(Number(e.target.value) || 0)}
              className="w-20 px-3 py-1.5 rounded-xl border border-slate-300 bg-white text-center font-bold text-emerald-600"
            />
          </label>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Bidang Koordinat Kartesius SVG */}
        <div className="lg:col-span-7 flex flex-col items-center">
          <svg viewBox={`0 0 ${size} ${size}`} className="w-full max-w-[400px] bg-slate-50 rounded-2xl border border-slate-200">
            {/* Grid */}
            {Array.from({ length: range * 2 + 1 }, (_, i) => i - range).map((val) => (
              <g key={val}>
                <line
                  x1={toSvgX(val)}
                  y1={0}
                  x2={toSvgX(val)}
                  y2={size}
                  stroke={val === 0 ? '#334155' : '#E2E8F0'}
                  strokeWidth={val === 0 ? 2 : 1}
                />
                <line
                  x1={0}
                  y1={toSvgY(val)}
                  x2={size}
                  y2={toSvgY(val)}
                  stroke={val === 0 ? '#334155' : '#E2E8F0'}
                  strokeWidth={val === 0 ? 2 : 1}
                />
                {val !== 0 && val % 2 === 0 && (
                  <>
                    <text x={toSvgX(val) - 5} y={toSvgY(0) + 14} fontSize="10" fill="#64748B">
                      {val}
                    </text>
                    <text x={toSvgX(0) + 6} y={toSvgY(val) + 3} fontSize="10" fill="#64748B">
                      {val}
                    </text>
                  </>
                )}
              </g>
            ))}

            {/* Label Sumbu */}
            <text x={size - 16} y={toSvgY(0) - 8} fontSize="12" fontWeight="bold" fill="#1E293B">X</text>
            <text x={toSvgX(0) + 8} y={16} fontSize="12" fontWeight="bold" fill="#1E293B">Y</text>

            {/* Garis Fungsi Linear */}
            <line
              x1={toSvgX(x1)}
              y1={toSvgY(y1)}
              x2={toSvgX(x2)}
              y2={toSvgY(y2)}
              stroke="#4F46E5"
              strokeWidth="3"
              strokeLinecap="round"
            />

            {/* Plot Titik dari Tabel */}
            {tableData.map(
              (pt) =>
                Math.abs(pt.y) <= range && (
                  <g key={pt.x}>
                    <circle cx={toSvgX(pt.x)} cy={toSvgY(pt.y)} r="4.5" fill="#0EA5E9" stroke="#FFFFFF" strokeWidth="1.5" />
                  </g>
                )
            )}

            {/* Titik Uji Pilihan Siswa */}
            {Math.abs(customX) <= range && Math.abs(customY) <= range && (
              <g>
                <circle cx={toSvgX(customX)} cy={toSvgY(customY)} r="7" fill="#F43F5E" stroke="#FFFFFF" strokeWidth="2" />
                <text
                  x={toSvgX(customX) + 10}
                  y={toSvgY(customY) - 8}
                  fontSize="11"
                  fontWeight="bold"
                  fill="#BE123C"
                >
                  ({customX}, {customY})
                </text>
              </g>
            )}
          </svg>
        </div>

        {/* Tabel Pasangan Koordinat & Penjelasan Visual */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-sky-50/70 p-4 rounded-2xl border border-sky-100">
            <h4 className="font-bold text-slate-800 text-sm mb-2">1. Tabel Pasangan Nilai (x, y)</h4>
            <div className="overflow-x-auto">
              <table className="w-full text-center text-sm bg-white rounded-xl overflow-hidden">
                <thead className="bg-sky-100 text-sky-900">
                  <tr>
                    <th className="py-1.5 px-2">x</th>
                    <th className="py-1.5 px-2">y = {m}x + {c}</th>
                    <th className="py-1.5 px-2">Titik (x, y)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {tableData.map((row) => (
                    <tr key={row.x} className="hover:bg-sky-50/50">
                      <td className="py-1 font-medium text-slate-700">{row.x}</td>
                      <td className="py-1 text-indigo-600 font-semibold">{row.y}</td>
                      <td className="py-1 text-slate-600">({row.x}, {row.y})</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-rose-50/70 p-4 rounded-2xl border border-rose-100 space-y-2">
            <h4 className="font-bold text-rose-900 text-sm">2. Uji Titik Koordinat Mandiri</h4>
            <div className="flex items-center gap-3">
              <span className="text-sm text-slate-700">Masukkan nilai x:</span>
              <input
                type="number"
                min="-8"
                max="8"
                value={customX}
                onChange={(e) => setCustomX(Number(e.target.value) || 0)}
                className="w-20 px-2.5 py-1 rounded-xl border border-rose-200 bg-white font-bold text-rose-600 text-center"
              />
              <span className="text-sm font-semibold text-slate-800">
                &rarr; Titik merah: <span className="text-rose-600">({customX}, {customY})</span>
              </span>
            </div>
          </div>

          <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200 text-sm text-amber-950 space-y-1">
            <p className="font-bold">3. Interpretasi Grafik & Gradien:</p>
            <p>{interpretasiGradien}</p>
            <p>
              <strong>Titik potong sumbu Y:</strong> (0, {c}) saat x = 0.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};