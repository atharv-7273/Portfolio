import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Award, BookOpen, User, Sparkles, CheckCircle2, Heart, Target, Cpu } from 'lucide-react';
import { PERSONAL_INFO, EDUCATION } from '../constants/portfolioData';

export const About: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      
      {/* Header */}
      <div className="space-y-3 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-blue-500/10 text-blue-400 text-xs font-mono">
          <User className="w-3.5 h-3.5" />
          <span>Profile & Background</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          About {PERSONAL_INFO.name}
        </h1>
        <p className="text-sm text-slate-300">
          Computer Engineering student specializing in full-stack MERN web development, REST API design, and data analytics.
        </p>
      </div>

      {/* Main Grid Intro */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Professional Intro Card */}
        <div className="lg:col-span-7 glass-card p-6 sm:p-8 rounded-2xl border border-slate-800 space-y-6">
          <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
            <Cpu className="w-5 h-5 text-blue-400" />
            <span>Engineering Background</span>
          </h2>
          
          <p className="text-sm text-slate-300 leading-relaxed">
            I am currently a Computer Engineering student at <strong className="text-white font-semibold">{PERSONAL_INFO.university}</strong> (Batch 2023–2027) with a CGPA of <strong className="text-emerald-400 font-bold">{PERSONAL_INFO.gpa}</strong>. My core expertise centers around full-stack web application development using the MERN stack (MongoDB, Express.js, React.js, Node.js), robust REST APIs, and database architecture.
          </p>

          <p className="text-sm text-slate-300 leading-relaxed">
            I have hands-on experience building production-grade web applications with JWT authentication, real-time admin management panels, Cloudinary media storage, and machine learning models for agricultural decision support systems in Python.
          </p>

          {/* Career Objective */}
          <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800/80 space-y-2">
            <h3 className="text-xs font-mono uppercase tracking-wider text-purple-400 font-bold flex items-center gap-2">
              <Target className="w-4 h-4" />
              Career Objective
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Seeking Software Engineering intern or full-time full-stack developer roles where I can leverage my expertise in React.js, Node.js, Express, Java, SQL, and modern cloud deployment practices to build efficient, scalable products.
            </p>
          </div>

          {/* Personal Interests */}
          <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800/80 space-y-2">
            <h3 className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold flex items-center gap-2">
              <Heart className="w-4 h-4 text-emerald-400" />
              Hobbies & Interests
            </h3>
            <div className="flex flex-wrap gap-2 text-xs font-mono text-slate-300">
              <span className="px-2.5 py-1 rounded bg-slate-800 border border-slate-700">Playing Chess</span>
              <span className="px-2.5 py-1 rounded bg-slate-800 border border-slate-700">Playing Volleyball</span>
              <span className="px-2.5 py-1 rounded bg-slate-800 border border-slate-700">Exploring New Tech</span>
              <span className="px-2.5 py-1 rounded bg-slate-800 border border-slate-700">Competitive Coding</span>
            </div>
          </div>
        </div>

        {/* Right Statistics Cards */}
        <div className="lg:col-span-5 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="glass-card p-5 rounded-2xl border border-slate-800 text-center space-y-1">
              <div className="text-3xl font-extrabold text-blue-400 font-mono">10+</div>
              <div className="text-xs font-bold text-white">Projects Built</div>
              <div className="text-[10px] text-slate-400">Full-Stack & ML</div>
            </div>

            <div className="glass-card p-5 rounded-2xl border border-slate-800 text-center space-y-1">
              <div className="text-3xl font-extrabold text-purple-400 font-mono">18+</div>
              <div className="text-xs font-bold text-white">Skills & Tools</div>
              <div className="text-[10px] text-slate-400">MERN, Java, SQL</div>
            </div>

            <div className="glass-card p-5 rounded-2xl border border-slate-800 text-center space-y-1">
              <div className="text-3xl font-extrabold text-emerald-400 font-mono">2nd</div>
              <div className="text-xs font-bold text-white">Hackathon Rank</div>
              <div className="text-[10px] text-slate-400">Web-Fusion 2025</div>
            </div>

            <div className="glass-card p-5 rounded-2xl border border-slate-800 text-center space-y-1">
              <div className="text-3xl font-extrabold text-cyan-400 font-mono">9.15</div>
              <div className="text-xs font-bold text-white">CGPA Score</div>
              <div className="text-[10px] text-slate-400">Computer Engg</div>
            </div>
          </div>

          {/* Key Academic Metrics */}
          <div className="glass-card p-6 rounded-2xl border border-slate-800 space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-wider text-blue-400 font-bold">
              Academic Highlights
            </h3>
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-slate-800">
              <span className="text-xs text-slate-300">B.E. Computer Engineering</span>
              <span className="text-sm font-bold text-emerald-400 font-mono">CGPA 9.15 / 10</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-slate-800">
              <span className="text-xs text-slate-300">10th SSC (Maharashtra Board)</span>
              <span className="text-xs font-bold text-purple-400 font-mono">94.40%</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-slate-800">
              <span className="text-xs text-slate-300">12th HSC (MSBSHSE)</span>
              <span className="text-xs font-bold text-cyan-400 font-mono">78.17%</span>
            </div>
          </div>
        </div>

      </div>

      {/* Education Timeline */}
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <GraduationCap className="w-6 h-6 text-blue-400" />
          <h2 className="text-2xl font-extrabold text-white tracking-tight">
            Education Timeline
          </h2>
        </div>

        <div className="glass-card p-6 sm:p-8 rounded-2xl border border-slate-800 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-800">
            <div>
              <h3 className="text-xl font-extrabold text-white">{EDUCATION.degree}</h3>
              <p className="text-sm text-slate-400">{EDUCATION.institution} — {EDUCATION.location}</p>
            </div>
            <div className="text-right">
              <span className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 font-mono text-xs font-bold">
                {EDUCATION.period}
              </span>
              <p className="text-xs text-emerald-400 font-mono mt-1">GPA: {EDUCATION.gpa}</p>
            </div>
          </div>

          {/* Honors & Coursework */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-purple-400 font-bold mb-3">
                Core Coursework
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {EDUCATION.coursework.map((c) => (
                  <div key={c} className="flex items-center gap-2 p-2 rounded-lg bg-slate-900 border border-slate-800/80 text-slate-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" />
                    <span>{c}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold mb-3">
                Honors & Leadership
              </h4>
              <div className="space-y-2 text-xs">
                {EDUCATION.honors.map((h) => (
                  <div key={h} className="p-3 rounded-xl bg-slate-900 border border-slate-800/80 text-slate-300 flex items-center gap-2">
                    <Award className="w-4 h-4 text-amber-400 flex-shrink-0" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
};
