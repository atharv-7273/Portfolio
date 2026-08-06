import React from 'react';
import { Download, Printer, FileText, CheckCircle2, User, Briefcase, GraduationCap, Award, Sparkles } from 'lucide-react';
import { PERSONAL_INFO, SKILLS, EXPERIENCES, EDUCATION } from '../constants/portfolioData';
import { soundFx } from '../utils/audio';

interface ResumeProps {
  onOpenResumeModal: () => void;
}

export const ResumePage: React.FC<ResumeProps> = ({ onOpenResumeModal }) => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-slate-800">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-blue-500/10 text-blue-400 text-xs font-mono mb-2">
            <FileText className="w-3.5 h-3.5" />
            <span>Interactive Curriculum Vitae</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Curriculum Vitae / Resume
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Standard 1-page software engineer format optimized for ATS scanners.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              soundFx.playPop();
              onOpenResumeModal();
            }}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold text-xs flex items-center gap-2 shadow-lg shadow-blue-500/20"
          >
            <Download className="w-4 h-4" />
            <span>Download Formatted Resume</span>
          </button>
        </div>
      </div>

      {/* Resume Container Card */}
      <div className="glass-card p-6 sm:p-10 rounded-2xl border border-slate-800 space-y-8 bg-[#090e1a]">
        
        {/* Header Block */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">{PERSONAL_INFO.name}</h2>
            <p className="text-sm font-semibold text-blue-400 mt-1">{PERSONAL_INFO.title}</p>
            <p className="text-xs text-slate-400 mt-1">{PERSONAL_INFO.location} | {PERSONAL_INFO.email}</p>
          </div>

          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono space-y-1">
            <div className="text-slate-300">GPA: <strong className="text-emerald-400">{PERSONAL_INFO.gpa}</strong></div>
            <div className="text-slate-300">Graduation: <strong className="text-white">{PERSONAL_INFO.graduationYear}</strong></div>
          </div>
        </div>

        {/* Summary */}
        <div className="space-y-2">
          <h3 className="text-xs font-mono uppercase tracking-wider text-purple-400 font-bold flex items-center gap-1.5">
            <User className="w-4 h-4" />
            <span>Professional Summary</span>
          </h3>
          <p className="text-xs text-slate-300 leading-relaxed bg-slate-900/60 p-4 rounded-xl border border-slate-800/80">
            {PERSONAL_INFO.bio}
          </p>
        </div>

        {/* Education */}
        <div className="space-y-3">
          <h3 className="text-xs font-mono uppercase tracking-wider text-blue-400 font-bold flex items-center gap-1.5">
            <GraduationCap className="w-4 h-4" />
            <span>Education</span>
          </h3>
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 space-y-2 text-xs">
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-bold text-white text-sm">{EDUCATION.degree}</h4>
                <p className="text-slate-400">{EDUCATION.institution} — {EDUCATION.location}</p>
              </div>
              <span className="font-mono text-emerald-400 font-bold">{EDUCATION.period}</span>
            </div>

            <div className="pt-2 border-t border-slate-800">
              <span className="text-slate-400 font-semibold block mb-1">Key Computer Engineering Coursework:</span>
              <div className="flex flex-wrap gap-1.5">
                {EDUCATION.coursework.map(c => (
                  <span key={c} className="px-2 py-0.5 rounded bg-slate-800 text-[11px] font-mono text-slate-300">
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Experience */}
        <div className="space-y-3">
          <h3 className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold flex items-center gap-1.5">
            <Briefcase className="w-4 h-4" />
            <span>Work & Internship Experience</span>
          </h3>
          {EXPERIENCES.map((exp) => (
            <div key={exp.id} className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 space-y-2 text-xs">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-bold text-white text-sm">{exp.title}</h4>
                  <p className="text-slate-400">{exp.organization} — {exp.location}</p>
                </div>
                <span className="font-mono text-slate-400">{exp.period}</span>
              </div>
              <ul className="list-disc list-inside space-y-1 text-slate-300 leading-relaxed">
                {exp.description.map((d, i) => (
                  <li key={i}>{d}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Skills Summary */}
        <div className="space-y-3">
          <h3 className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold flex items-center gap-1.5">
            <Sparkles className="w-4 h-4" />
            <span>Technical Skills Matrix</span>
          </h3>
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
            <div>
              <span className="text-blue-400 font-bold block mb-1">Languages:</span>
              <p className="text-slate-300">C, C++, Java, JavaScript, TypeScript, Python</p>
            </div>
            <div>
              <span className="text-purple-400 font-bold block mb-1">Frontend:</span>
              <p className="text-slate-300">React, HTML5, CSS3, Tailwind CSS, Bootstrap</p>
            </div>
            <div>
              <span className="text-emerald-400 font-bold block mb-1">Backend & DB:</span>
              <p className="text-slate-300">Node.js, Express, REST APIs, MongoDB, MySQL, SQL</p>
            </div>
            <div>
              <span className="text-amber-400 font-bold block mb-1">Tools & Cloud:</span>
              <p className="text-slate-300">Git, GitHub, VS Code, Postman, Docker, Render, Cloudinary</p>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
