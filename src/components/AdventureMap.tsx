import React from 'react';
import { BookOpen, Sparkles, Lock, CheckCircle2, Trophy, Package } from 'lucide-react';

export interface SublevelNode {
  id: number;
  code: string;
  title: string;
  materialDone: boolean;
  practiceDone: boolean;
  missionUnlocked: boolean;
  missionDone: boolean;
}

export interface LevelUnit {
  levelNumber: number;
  title: string;
  character: string;
  bannerColor: string;
  buttonColor: string;
  shadowColor: string;
  sublevels: SublevelNode[];
  evaluationUnlocked: boolean;
  evaluationDone: boolean;
}

interface AdventureMapProps {
  levels: LevelUnit[];
  onOpenLearning: (sublevelCode: string, tab: 'story' | 'material' | 'practice') => void;
  onOpenMission: (sublevelCode: string) => void;
  onOpenEvaluation: (levelNumber: number) => void;
}

const PATH_OFFSETS = [
  'translate-x-0',
  '-translate-x-10',
  '-translate-x-14',
  '-translate-x-6',
  'translate-x-8',
  'translate-x-12',
];

export const AdventureMap: React.FC<AdventureMapProps> = ({
  levels,
  onOpenLearning,
  onOpenMission,
  onOpenEvaluation,
}) => {
  return (
    <div className="max-w-xl mx-auto py-6 px-4 space-y-12">
      {levels.map((lvl) => (
        <section key={lvl.levelNumber} className="space-y-8">
          {/* Header Unit Pastel */}
          <div
            className="rounded-3xl p-5 text-white shadow-md flex items-center justify-between"
            style={{ backgroundColor: lvl.bannerColor }}
          >
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider opacity-90">
                LEVEL {lvl.levelNumber} &bull; BERSAMA {lvl.character.toUpperCase()}
              </p>
              <h2 className="text-xl font-extrabold mt-0.5">{lvl.title}</h2>
            </div>
            <button
              onClick={() => lvl.sublevels?.[0] && onOpenLearning(lvl.sublevels[0].code, 'material')}
              className="bg-white/20 hover:bg-white/30 transition px-3.5 py-2 rounded-2xl text-xs font-bold flex items-center gap-1.5 backdrop-blur-sm"
            >
              <BookOpen className="w-4 h-4" />
              Materi
            </button>
          </div>

          {/* Jalur Melengkung Sublevel + Peti Misi */}
          <div className="flex flex-col items-center space-y-6">
            {lvl.sublevels.map((sub, idx) => {
              const offsetLearn = PATH_OFFSETS[(idx * 2) % PATH_OFFSETS.length];
              const offsetMission = PATH_OFFSETS[(idx * 2 + 1) % PATH_OFFSETS.length];

              return (
                <React.Fragment key={sub.code}>
                  {/* Node 1: Eksplorasi, Materi & Latihan (Selalu Terbuka) */}
                  <div className={`flex flex-col items-center ${offsetLearn} transition-transform`}>
                    <button
                      onClick={() => onOpenLearning(sub.code, 'story')}
                      style={{
                        backgroundColor: lvl.buttonColor,
                        boxShadow: `0 6px 0 ${lvl.shadowColor}`,
                      }}
                      className="w-[72px] h-[72px] rounded-full flex items-center justify-center text-white active:translate-y-1 transition-all relative group"
                      title={`Belajar Sublevel ${sub.code}: ${sub.title}`}
                    >
                      {sub.practiceDone ? (
                        <CheckCircle2 className="w-8 h-8" />
                      ) : (
                        <Sparkles className="w-8 h-8" />
                      )}
                      <span className="absolute -top-2 -right-2 bg-white text-slate-800 text-[11px] font-extrabold px-2 py-0.5 rounded-full shadow border border-slate-100">
                        {sub.code}
                      </span>
                    </button>
                    <span className="mt-2 text-xs font-bold text-slate-700 text-center max-w-[150px]">
                      {sub.title}
                    </span>
                    <div className="flex gap-1.5 mt-1">
                      <button
                        onClick={() => onOpenLearning(sub.code, 'material')}
                        className="text-[11px] font-semibold text-sky-700 bg-sky-100 hover:bg-sky-200 px-2.5 py-0.5 rounded-full"
                      >
                        Materi
                      </button>
                      <button
                        onClick={() => onOpenLearning(sub.code, 'practice')}
                        className="text-[11px] font-semibold text-indigo-700 bg-indigo-100 hover:bg-indigo-200 px-2.5 py-0.5 rounded-full"
                      >
                        Latihan
                      </button>
                    </div>
                  </div>

                  {/* Node 2: Peti Misi Kontekstual (Terkunci/Terbuka oleh Guru) */}
                  <div className={`flex flex-col items-center ${offsetMission} transition-transform`}>
                    <button
                      disabled={!sub.missionUnlocked}
                      onClick={() => onOpenMission(sub.code)}
                      className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all ${
                        sub.missionDone
                          ? 'bg-emerald-400 text-white shadow-[0_5px_0_#059669]'
                          : sub.missionUnlocked
                          ? 'bg-amber-400 text-amber-950 shadow-[0_5px_0_#D97706] hover:scale-105 active:translate-y-1'
                          : 'bg-slate-200 text-slate-400 shadow-[0_5px_0_#CBD5E1] cursor-not-allowed'
                      }`}
                    >
                      {sub.missionUnlocked ? <Package className="w-7 h-7" /> : <Lock className="w-6 h-6" />}
                    </button>
                    <span className="mt-1.5 text-[11px] font-bold text-slate-500">
                      Misi {sub.code} {sub.missionUnlocked ? '' : '(Terkunci)'}
                    </span>
                  </div>
                </React.Fragment>
              );
            })}

            {/* Node Akhir Level: Trofi Evaluasi */}
            <div className="pt-2 flex flex-col items-center">
              <div className="flex items-center gap-3 mb-3 text-slate-400 text-xs font-bold">
                <span className="h-px w-10 bg-slate-200" />
                EVALUASI LEVEL {lvl.levelNumber}
                <span className="h-px w-10 bg-slate-200" />
              </div>
              <button
                disabled={!lvl.evaluationUnlocked}
                onClick={() => onOpenEvaluation(lvl.levelNumber)}
                className={`w-20 h-20 rounded-full flex items-center justify-center transition-all ${
                  lvl.evaluationDone
                    ? 'bg-emerald-500 text-white shadow-[0_6px_0_#047857]'
                    : lvl.evaluationUnlocked
                    ? 'bg-pink-500 text-white shadow-[0_6px_0_#BE185D] ring-4 ring-pink-200 hover:scale-105 active:translate-y-1'
                    : 'bg-slate-200 text-slate-400 shadow-[0_6px_0_#CBD5E1] cursor-not-allowed'
                }`}
              >
                {lvl.evaluationUnlocked ? <Trophy className="w-9 h-9" /> : <Lock className="w-7 h-7" />}
              </button>
              <span className="mt-2 text-xs font-extrabold text-slate-700">
                {lvl.evaluationUnlocked ? 'Mulai Evaluasi Akhir Level' : 'Menunggu Dibuka Guru'}
              </span>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
};