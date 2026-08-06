import React from 'react';
import { Award, Trophy, Star, Sparkles, CheckCircle2 } from 'lucide-react';
import { ACHIEVEMENTS } from '../constants/portfolioData';

export const Achievements: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Header */}
      <div className="space-y-3 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-amber-500/10 text-amber-400 text-xs font-mono">
          <Trophy className="w-3.5 h-3.5" />
          <span>Honors & Awards</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Achievements & Competitions
        </h1>
        <p className="text-sm text-slate-300">
          National hackathon championships, open source contributions, and academic merit recognitions.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {ACHIEVEMENTS.map((item) => (
          <div
            key={item.id}
            className="glass-card p-6 rounded-2xl border border-slate-800/80 hover:border-amber-500/40 space-y-4 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
                  <Trophy className="w-6 h-6" />
                </div>
                <span className="px-2.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-amber-400 font-mono text-[11px] font-bold">
                  {item.rank}
                </span>
              </div>

              <h3 className="text-lg font-extrabold text-white leading-snug">
                {item.title}
              </h3>

              <div className="text-xs font-semibold text-blue-400 font-mono">
                {item.event} • {item.date}
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                {item.description}
              </p>

              <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 text-xs text-slate-300 space-y-1">
                <span className="text-[10px] text-slate-400 uppercase font-mono font-bold block">Key Impact:</span>
                <p className="text-slate-200 font-semibold">{item.impact}</p>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800 flex flex-wrap gap-1.5">
              {item.tags.map((t) => (
                <span key={t} className="px-2 py-0.5 rounded bg-slate-900 text-[10px] font-mono text-slate-400 border border-slate-800">
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
