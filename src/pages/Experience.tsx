import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Briefcase, Award, CheckCircle2, MapPin, Calendar, Sparkles } from 'lucide-react';
import { EXPERIENCES } from '../constants/portfolioData';
import { soundFx } from '../utils/audio';

export const Experience: React.FC = () => {
  const [filterType, setFilterType] = useState<string>('All');

  const filterOptions = ['All', 'Internship', 'Hackathon', 'Training'];

  const filteredItems = EXPERIENCES.filter(item => {
    if (filterType === 'All') return true;
    return item.type === filterType;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Header */}
      <div className="space-y-3 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-emerald-500/10 text-emerald-400 text-xs font-mono">
          <Briefcase className="w-3.5 h-3.5" />
          <span>Professional Journey</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Experience & Timeline
        </h1>
        <p className="text-sm text-slate-300">
          Software engineering internships, national hackathon championships, and intensive systems training.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex justify-center">
        <div className="inline-flex items-center gap-1.5 p-1.5 rounded-2xl bg-slate-900/80 border border-slate-800">
          {filterOptions.map((type) => (
            <button
              key={type}
              onClick={() => {
                soundFx.playClick();
                setFilterType(type);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                filterType === type
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/20'
                  : 'text-slate-400 hover:text-slate-100'
              }`}
            >
              {type}s
            </button>
          ))}
        </div>
      </div>

      {/* Timeline Container */}
      <div className="relative max-w-4xl mx-auto pl-6 sm:pl-8 border-l-2 border-slate-800 space-y-8">
        {filteredItems.map((exp) => (
          <div key={exp.id} className="relative group">
            
            {/* Timeline Dot */}
            <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-5 h-5 rounded-full bg-slate-900 border-2 border-blue-500 group-hover:border-purple-400 group-hover:scale-125 transition-all duration-200 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-blue-400 group-hover:bg-purple-400" />
            </div>

            {/* Experience Card */}
            <div className="glass-card p-6 rounded-2xl border border-slate-800/80 hover:border-blue-500/40 space-y-4 transition-all">
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800/80">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-bold text-white">{exp.title}</h3>
                    {exp.badgeText && (
                      <span className="px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 text-[10px] font-mono font-bold">
                        {exp.badgeText}
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-semibold text-blue-400 mt-0.5">{exp.organization}</p>
                </div>

                <div className="flex flex-col sm:items-end text-xs text-slate-400 font-mono gap-1">
                  <div className="flex items-center gap-1 text-slate-300">
                    <Calendar className="w-3.5 h-3.5 text-purple-400" />
                    <span>{exp.period}</span>
                  </div>
                  <div className="flex items-center gap-1 text-slate-400">
                    <MapPin className="w-3.5 h-3.5 text-red-400" />
                    <span>{exp.location}</span>
                  </div>
                </div>
              </div>

              {/* Description Bullets */}
              <ul className="space-y-2 text-xs text-slate-300 leading-relaxed">
                {exp.description.map((d, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>

              {/* Technologies Used */}
              <div className="pt-2 flex flex-wrap gap-1.5">
                {exp.technologies.map((tech) => (
                  <span key={tech} className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-[10px] font-mono text-slate-300">
                    {tech}
                  </span>
                ))}
              </div>

            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
