import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Download, Printer, CheckCircle2, FileText, Sparkles, User, Briefcase, GraduationCap, Award } from 'lucide-react';
import { PERSONAL_INFO, SKILLS, EXPERIENCES, EDUCATION } from '../constants/portfolioData';
import { soundFx } from '../utils/audio';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [downloading, setDownloading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  if (!isOpen) return null;

  const handleDownload = () => {
    soundFx.playPop();
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      setDownloadSuccess(true);
      soundFx.playSuccess();

      // Trigger standard browser download for formatted plain text or dynamic HTML printable document
      const resumeContent = `
===================================================================
                     ${PERSONAL_INFO.name.toUpperCase()} - RESUME
          ${PERSONAL_INFO.title}
===================================================================
Email: ${PERSONAL_INFO.email}
Location: ${PERSONAL_INFO.location}
GitHub: ${PERSONAL_INFO.github} | LinkedIn: ${PERSONAL_INFO.linkedin}

SUMMARY:
${PERSONAL_INFO.bio}

EDUCATION:
${EDUCATION.degree} - ${EDUCATION.institution} (${EDUCATION.period})
Cumulative CGPA: ${EDUCATION.gpa}

TECHNICAL SKILLS:
Languages: JavaScript, Java, Python, C, C++
Frontend: React.js, HTML5, CSS3, Tailwind CSS
Backend & DB: Node.js, Express.js, REST APIs, JWT Auth, MongoDB, MySQL, SQL
Tools & Cloud: Git, GitHub, Postman, Cloudinary

EXPERIENCE & INTERNSHIPS:
${EXPERIENCES.map(e => `
- ${e.title} @ ${e.organization} (${e.period})
  * ${e.description.join('\n  * ')}
`).join('')}

===================================================================
`;

      const element = document.createElement('a');
      const file = new Blob([resumeContent], { type: 'text/plain' });
      element.href = URL.createObjectURL(file);
      element.download = `${PERSONAL_INFO.name.replace(/\s+/g, '_')}_Resume.txt`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);

      setTimeout(() => setDownloadSuccess(false), 3000);
    }, 1000);
  };

  const handlePrint = () => {
    soundFx.playClick();
    window.print();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="w-full max-w-4xl bg-[#0a0f1d] border border-slate-800 rounded-2xl shadow-2xl overflow-hidden my-auto flex flex-col max-h-[92vh]"
        >
          {/* Header Bar */}
          <div className="p-4 sm:p-5 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-blue-500/10 border border-blue-500/30 text-blue-400">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">{PERSONAL_INFO.name} — Official Resume</h3>
                <p className="text-xs text-slate-400 font-mono">B.E. Computer Engineering | MERN & Full-Stack Specialist</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrint}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition-colors hidden sm:flex"
                title="Print Resume"
              >
                <Printer className="w-4 h-4" />
                <span>Print</span>
              </button>

              <button
                onClick={handleDownload}
                disabled={downloading}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white text-xs font-semibold flex items-center gap-2 shadow-lg shadow-blue-500/20 transition-all"
              >
                {downloading ? (
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : downloadSuccess ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                    <span>Downloaded!</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    <span>Download TXT/PDF</span>
                  </>
                )}
              </button>

              <button
                onClick={onClose}
                className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Printable Resume Document View */}
          <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-slate-300 font-sans bg-[#0d1326]">
            
            {/* Header section */}
            <div className="pb-6 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">{PERSONAL_INFO.name}</h1>
                <p className="text-sm font-semibold text-blue-400 mt-1">{PERSONAL_INFO.title}</p>
                <p className="text-xs text-slate-400 mt-1">{PERSONAL_INFO.location} | {PERSONAL_INFO.email}</p>
              </div>

              <div className="flex flex-col text-xs text-slate-400 font-mono gap-1">
                <span>GPA: <strong className="text-emerald-400">{PERSONAL_INFO.gpa}</strong></span>
                <span>Graduation: <strong className="text-white">{PERSONAL_INFO.graduationYear}</strong></span>
                <span className="text-purple-400">SIH National Winner</span>
              </div>
            </div>

            {/* Summary */}
            <div className="space-y-2">
              <h2 className="text-xs font-mono uppercase tracking-wider text-blue-400 font-bold flex items-center gap-2">
                <User className="w-4 h-4" />
                Executive Summary
              </h2>
              <p className="text-xs text-slate-300 leading-relaxed bg-slate-900/60 p-3.5 rounded-xl border border-slate-800/80">
                {PERSONAL_INFO.bio}
              </p>
            </div>

            {/* Education */}
            <div className="space-y-2">
              <h2 className="text-xs font-mono uppercase tracking-wider text-purple-400 font-bold flex items-center gap-2">
                <GraduationCap className="w-4 h-4" />
                Education
              </h2>
              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 space-y-2 text-xs">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-white text-sm">{EDUCATION.degree}</h3>
                    <p className="text-slate-400">{EDUCATION.institution} — {EDUCATION.location}</p>
                  </div>
                  <span className="font-mono text-emerald-400 font-bold">{EDUCATION.period}</span>
                </div>
                <div className="pt-2 border-t border-slate-800/60">
                  <span className="text-slate-400 font-semibold">Key Coursework:</span>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {EDUCATION.coursework.map(c => (
                      <span key={c} className="px-2 py-0.5 rounded bg-slate-800 text-[11px] font-mono text-slate-300">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Technical Skills */}
            <div className="space-y-2">
              <h2 className="text-xs font-mono uppercase tracking-wider text-cyan-400 font-bold flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                Core Technical Stack
              </h2>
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

            {/* Work & Internship Experience */}
            <div className="space-y-3">
              <h2 className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold flex items-center gap-2">
                <Briefcase className="w-4 h-4" />
                Experience & Internships
              </h2>
              {EXPERIENCES.map((exp) => (
                <div key={exp.id} className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 space-y-2 text-xs">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-white text-sm">{exp.title}</h3>
                      <p className="text-slate-400">{exp.organization} — {exp.location}</p>
                    </div>
                    <span className="font-mono text-slate-400">{exp.period}</span>
                  </div>
                  <ul className="list-disc list-inside space-y-1 text-slate-300 leading-relaxed pl-1">
                    {exp.description.map((d, i) => (
                      <li key={i}>{d}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
