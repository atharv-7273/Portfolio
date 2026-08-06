import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Github, Linkedin, Mail, Twitter, Heart, Code, Terminal } from 'lucide-react';
import { PERSONAL_INFO } from '../constants/portfolioData';
import { soundFx } from '../utils/audio';

interface FooterProps {
  onOpenCLI: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenCLI }) => {
  const scrollToTop = () => {
    soundFx.playPop();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-slate-800/80 bg-[#030712]/90 backdrop-blur-xl pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-slate-800/60">
          
          {/* Brand Info */}
          <div className="md:col-span-2 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center text-white font-mono font-bold text-lg shadow-lg shadow-blue-500/20">
                &lt;AK/&gt;
              </div>
              <span className="text-xl font-bold text-slate-100 tracking-tight">
                {PERSONAL_INFO.name}
              </span>
            </div>
            
            <p className="text-slate-400 text-sm max-w-md leading-relaxed">
              B.E. Computer Engineering Student at Dr. D. Y. Patil Institute of Technology specializing in MERN full-stack development, REST APIs, and data analysis.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noreferrer"
                onClick={() => soundFx.playClick()}
                className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-blue-500/50 hover:bg-slate-800 transition-all"
                title="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                onClick={() => soundFx.playClick()}
                className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-blue-500/50 hover:bg-slate-800 transition-all"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                onClick={() => soundFx.playClick()}
                className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-blue-500/50 hover:bg-slate-800 transition-all"
                title="Email Direct"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.twitter}
                target="_blank"
                rel="noreferrer"
                onClick={() => soundFx.playClick()}
                className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-blue-500/50 hover:bg-slate-800 transition-all"
                title="Twitter / X"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <button
                onClick={() => {
                  soundFx.playPop();
                  onOpenCLI();
                }}
                className="p-2.5 rounded-xl bg-blue-950/40 border border-blue-500/30 text-blue-400 hover:text-blue-300 hover:bg-blue-900/50 transition-all flex items-center gap-1.5 text-xs font-mono"
                title="Open Developer CLI"
              >
                <Terminal className="w-4 h-4" />
                <span className="hidden sm:inline">Launch CLI</span>
              </button>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-300 font-semibold">
              Navigation
            </h4>
            <div className="flex flex-col gap-2 text-sm text-slate-400">
              <Link to="/" onClick={() => soundFx.playClick()} className="hover:text-blue-400 transition-colors">Home</Link>
              <Link to="/about" onClick={() => soundFx.playClick()} className="hover:text-blue-400 transition-colors">About & Education</Link>
              <Link to="/skills" onClick={() => soundFx.playClick()} className="hover:text-blue-400 transition-colors">Skills & Tech Stack</Link>
              <Link to="/projects" onClick={() => soundFx.playClick()} className="hover:text-blue-400 transition-colors">Featured Projects</Link>
              <Link to="/experience" onClick={() => soundFx.playClick()} className="hover:text-blue-400 transition-colors">Experience & Timeline</Link>
            </div>
          </div>

          {/* Quick Info & Resources */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-300 font-semibold">
              Recognition
            </h4>
            <div className="flex flex-col gap-2 text-sm text-slate-400">
              <Link to="/achievements" onClick={() => soundFx.playClick()} className="hover:text-blue-400 transition-colors">Achievements & Awards</Link>
              <Link to="/certifications" onClick={() => soundFx.playClick()} className="hover:text-blue-400 transition-colors">Official Certifications</Link>
              <Link to="/resume" onClick={() => soundFx.playClick()} className="hover:text-blue-400 transition-colors">Interactive Resume</Link>
              <Link to="/contact" onClick={() => soundFx.playClick()} className="hover:text-blue-400 transition-colors">Get in Touch</Link>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.</p>
          
          <p className="flex items-center gap-1">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500/20" />
            <span>using React 19, TypeScript & Tailwind</span>
          </p>

          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-blue-500/50 hover:bg-slate-800 transition-all flex items-center gap-1.5 group"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
};
