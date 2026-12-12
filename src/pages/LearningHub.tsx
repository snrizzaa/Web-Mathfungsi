// src/pages/LearningHub.tsx
import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  Compass,
  FileQuestion,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Sparkles,
  Award,
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import { InteractiveCartesian } from '../components/InteractiveCartesian';

type StepKey = 'story' | 'exploration' | 'material' | 'example' | 'practice';

interface PracticeQuestion {
  id: string;
  stem: string;
  options: { label: string; text: string; is_correct: boolean }[];
  explanation: string;
  indicator: number;
}

interface LearningHubProps {
  sublevelCode: string; // Contoh: '1.1', '2.2'
  initialStep?: StepKey;
  studentId?: string | null; // Null jika akses tanpa login
  onBackToMap: () => void;
  onGoToMission: (sublevelCode: string) => void;
}

const STEPS: { key: StepKey; label: string; icon: React.ReactNode }[] = [
  { key: 'story', label: '1. Cerita', icon: <Sparkles className="w-4 h-4" /> },
  { key: 'exploration', label: '2. Eksplorasi', icon: <Compass className="w-4 h-4" /> },
  { key: 'material', label: '3. Materi', icon: <BookOpen className="w-4 h-4" /> },
  { key: 'example', label: '4. Contoh Soal', icon: <FileQuestion className="w-4 h-4" /> },
  { key: 'practice', label: '5. Latihan', icon: <CheckCircle className="w-4 h-4" /> },
];

export const LearningHub: React.FC<LearningHubProps> = ({
  sublevelCode,
  initialStep = 'story',
  studentId,
  onBackToMap,
  onGoToMission,
}) => {
  const [activeStep, setActiveStep] = useState<StepKey>(initialStep);
  const [sublevelData, setSublevelData] = useState<any>(null);
  const [contents, setContents] = useState<Record<string, any>>({});
  const [questions, setQuestions] = useState<PracticeQuestion[]>([]);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [checkedQuestions, setCheckedQuestions] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setActiveStep(initialStep);
    fetchSublevelBundle();
  }, [sublevelCode]);

  const fetchSublevelBundle = async () => {
    setLoading(true);
    // 1. Ambil metadata sublevel & level
    const { data: sub } = await supabase
      .from('sublevels')
      .select('id, sublevel_code, title, levels(level_number, title, character_name)')
      .eq('sublevel_code', sublevelCode)
      .single();

    if (sub) {
      setSublevelData(sub);

      // 2. Ambil konten Cerita, Eksplorasi, Materi, Contoh Soal
      const { data: contentRows } = await supabase
        .from('learning_contents')
        .select('*')
        .eq('sublevel_id', sub.id)
        .order('order_index', { ascending: true });

      const grouped: Record<string, any> = {};
      (contentRows || []).forEach((row) => {
        grouped[row.section_type] = row;
      });
      setContents(grouped);

      // 3. Ambil soal latihan mandiri sublevel ini
      const { data: qRows } = await supabase
        .from('questions')
        .select(`
          id,
          numeracy_indicator,
          question_versions (
            stem_text,
            explanation,
            question_options (option_label, option_text, is_correct)
          )
        `)
        .eq('sublevel_id', sub.id)
        .eq('category', 'practice')
        .eq('is_active', true);

      const formattedQ: PracticeQuestion[] = (qRows || []).map((q: any) => {
        const ver = q.question_versions?.[0];
        return {
          id: q.id,
          indicator: q.numeracy_indicator,
          stem: ver?.stem_text || '',
          explanation: ver?.explanation || '',
          options: ver?.question_options || [],
        };
      });
      setQuestions(formattedQ);
      setSelectedAnswers({});
      setCheckedQuestions({});
    }
    setLoading(false);
  };

  const handleCompletePractice = async () => {
    if (!studentId || !sublevelData) return;
    await supabase.from('student_progress').upsert(
      {
        student_id: studentId,
        sublevel_id: sublevelData.id,
        material_completed: true,
        practice_completed: true,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'student_id,sublevel_id' }
    );
  };

  const currentStepIndex = STEPS.findIndex((s) => s.key === activeStep);
  const goNext = () => {
    if (currentStepIndex < STEPS.length - 1) {
      setActiveStep(STEPS[currentStepIndex + 1].key);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };
  const goPrev = () => {
    if (currentStepIndex > 0) {
      setActiveStep(STEPS[currentStepIndex - 1].key);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto p-8 text-center text-slate-500 font-semibold">
        Memuat petualangan Sublevel {sublevelCode}...
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
      {/* Header Navigasi Sublevel */}
      <div className="bg-white rounded-3xl p-5 shadow-sm border border-sky-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <button
            onClick={onBackToMap}
            className="text-xs font-bold text-sky-600 hover:underline flex items-center gap-1 mb-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Kembali ke Peta Petualangan
          </button>
          <h1 className="text-lg sm:text-xl font-extrabold text-slate-800">
            Sublevel {sublevelCode}: {sublevelData?.title}
          </h1>
          <p className="text-xs text-slate-500">
            Level {sublevelData?.levels?.level_number} &bull; {sublevelData?.levels?.title}
          </p>
        </div>

        {/* Tombol Loncat ke Misi (Terpisah dari Latihan) */}
        <button
          onClick={() => onGoToMission(sublevelCode)}
          className="px-4 py-2.5 rounded-2xl bg-amber-100 hover:bg-amber-200 text-amber-900 font-extrabold text-xs flex items-center gap-2 self-start sm:self-center transition"
        >
          <Award className="w-4 h-4 text-amber-600" />
          Ke Misi Sublevel {sublevelCode}
        </button>
      </div>

      {/* Stepper Urutan Pembelajaran */}
      <div className="flex overflow-x-auto gap-2 pb-1">
        {STEPS.map((step) => {
          const isActive = step.key === activeStep;
          return (
            <button
              key={step.key}
              onClick={() => setActiveStep(step.key)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-extrabold whitespace-nowrap transition ${
                isActive
                  ? 'bg-sky-500 text-white shadow-sm'
                  : 'bg-white text-slate-600 hover:bg-sky-50 border border-slate-100'
              }`}
            >
              {step.icon}
              {step.label}
            </button>
          );
        })}
      </div>

      {/* Konten Berdasarkan Tahap */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-100 space-y-6">
        {activeStep === 'story' && (
          <div className="space-y-4">
            <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold">
              Kisah Kota Mathfungsi &bull; Bersama {sublevelData?.levels?.character_name}
            </span>
            <h2 className="text-xl font-extrabold text-slate-800">
              {contents.story?.title || 'Permasalahan Baru di Kota Mathfungsi'}
            </h2>
            <p className="text-slate-700 leading-relaxed whitespace-pre-line">
              {contents.story?.content_json?.narrative ||
                'Bantu warga Kota Mathfungsi memecahkan masalah sehari-hari menggunakan pola dan fungsi linear!'}
            </p>
          </div>
        )}

        {activeStep === 'exploration' && (
          <div className="space-y-5">
            <h2 className="text-xl font-extrabold text-slate-800">
              {contents.exploration?.title || 'Ayo Mengamati Pola!'}
            </h2>
            <p className="text-slate-700 leading-relaxed">
              {contents.exploration?.content_json?.prompt}
            </p>
            {/* Tampilkan Grafik Kartesius Interaktif khusus Level 2 */}
            {sublevelCode.startsWith('2.') && <InteractiveCartesian />}
          </div>
        )}

        {activeStep === 'material' && (
          <div className="space-y-5">
            <h2 className="text-xl font-extrabold text-slate-800">
              {contents.material?.title || 'Konsep Utama Fungsi Linear'}
            </h2>
            <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed space-y-3">
              {(contents.material?.content_json?.paragraphs || []).map((p: string, idx: number) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
            {contents.material?.content_json?.formula && (
              <div className="bg-sky-50 border-l-4 border-sky-500 p-4 rounded-r-2xl">
                <p className="text-xs font-bold text-sky-700 uppercase">Bentuk Umum / Rumus Penting</p>
                <p className="text-lg font-extrabold text-slate-900 mt-1">
                  {contents.material.content_json.formula}
                </p>
              </div>
            )}
          </div>
        )}

        {activeStep === 'example' && (
          <div className="space-y-4">
            <h2 className="text-xl font-extrabold text-slate-800">
              {contents.example?.title || 'Contoh Soal & Pembahasan Bertahap'}
            </h2>
            <div className="bg-slate-50 p-4 rounded-2xl text-slate-800 font-medium">
              {contents.example?.content_json?.problem}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="bg-sky-50/70 p-4 rounded-2xl">
                <p className="font-bold text-sky-900">Diketahui:</p>
                <p className="text-slate-700 mt-1">{contents.example?.content_json?.known}</p>
              </div>
              <div className="bg-indigo-50/70 p-4 rounded-2xl">
                <p className="font-bold text-indigo-900">Ditanyakan:</p>
                <p className="text-slate-700 mt-1">{contents.example?.content_json?.asked}</p>
              </div>
            </div>
            <div className="bg-emerald-50/60 p-4 rounded-2xl text-sm space-y-2">
              <p className="font-bold text-emerald-900">Langkah Penyelesaian & Interpretasi:</p>
              <p className="text-slate-700 whitespace-pre-line">
                {contents.example?.content_json?.solution}
              </p>
            </div>
          </div>
        )}

        {activeStep === 'practice' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-extrabold text-slate-800">Latihan Mandiri Sublevel {sublevelCode}</h2>
                <p className="text-xs text-slate-500">
                  Dapat dikerjakan berulang kali untuk memperkuat pemahaman sebelum masuk ke Misi.
                </p>
              </div>
              <button
                onClick={() => {
                  setSelectedAnswers({});
                  setCheckedQuestions({});
                }}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 px-3 py-2 rounded-xl"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Ulangi Latihan
              </button>
            </div>

            {questions.length === 0 ? (
              <p className="text-sm text-slate-500">Soal latihan sedang disiapkan guru di Bank Soal.</p>
            ) : (
              <div className="space-y-6">
                {questions.map((q, index) => {
                  const chosen = selectedAnswers[q.id];
                  const isChecked = checkedQuestions[q.id];
                  const chosenOpt = q.options.find((o) => o.label === chosen);

                  return (
                    <div key={q.id} className="p-5 rounded-2xl border border-slate-200 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-extrabold text-sky-700 bg-sky-50 px-2.5 py-1 rounded-lg">
                          Soal {index + 1} &bull; Indikator Numerasi {q.indicator}
                        </span>
                      </div>
                      <p className="text-sm font-medium text-slate-800 leading-relaxed">{q.stem}</p>

                      <div className="space-y-2">
                        {q.options.map((opt) => (
                          <button
                            key={opt.label}
                            type="button"
                            onClick={() => {
                              setSelectedAnswers((prev) => ({ ...prev, [q.id]: opt.label }));
                              setCheckedQuestions((prev) => ({ ...prev, [q.id]: false }));
                            }}
                            className={`w-full text-left px-4 py-2.5 rounded-xl border text-sm transition flex items-center gap-3 ${
                              chosen === opt.label
                                ? 'border-sky-500 bg-sky-50 font-semibold text-sky-950'
                                : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                            }`}
                          >
                            <span className="w-6 h-6 rounded-full bg-white border border-slate-300 flex items-center justify-center text-xs font-bold">
                              {opt.label}
                            </span>
                            <span>{opt.text}</span>
                          </button>
                        ))}
                      </div>

                      {chosen && !isChecked && (
                        <button
                          type="button"
                          onClick={() => {
                            setCheckedQuestions((prev) => ({ ...prev, [q.id]: true }));
                            handleCompletePractice();
                          }}
                          className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700"
                        >
                          Periksa Jawaban
                        </button>
                      )}

                      {isChecked && chosenOpt && (
                        <div
                          className={`p-4 rounded-xl text-xs space-y-1 ${
                            chosenOpt.is_correct
                              ? 'bg-emerald-50 border border-emerald-200 text-emerald-900'
                              : 'bg-rose-50 border border-rose-200 text-rose-900'
                          }`}
                        >
                          <p className="font-extrabold">
                            {chosenOpt.is_correct ? 'Tepat sekali!' : 'Kurang tepat, coba perhatikan pembahasannya:'}
                          </p>
                          <p className="leading-relaxed">{q.explanation}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Navigasi Sebelumnya / Selanjutnya */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
          <button
            onClick={goPrev}
            disabled={currentStepIndex === 0}
            className="px-4 py-2.5 rounded-2xl bg-slate-100 text-slate-700 text-xs font-bold disabled:opacity-40 flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" /> Tahap Sebelumnya
          </button>

          {currentStepIndex < STEPS.length - 1 ? (
            <button
              onClick={goNext}
              className="px-5 py-2.5 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white text-xs font-extrabold shadow-[0_3px_0_#0284C7] flex items-center gap-1.5"
            >
              Tahap Selanjutnya <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={() => onGoToMission(sublevelCode)}
              className="px-5 py-2.5 rounded-2xl bg-amber-400 hover:bg-amber-500 text-amber-950 text-xs font-extrabold shadow-[0_3px_0_#D97706] flex items-center gap-1.5"
            >
              Lanjut ke Misi Petualangan <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};