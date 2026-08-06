import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  ArrowRight, 
  Download, 
  Github, 
  Linkedin, 
  Mail, 
  MapPin, 
  Sparkles, 
  Terminal, 
  ExternalLink, 
  Briefcase, 
  Code2, 
  Award, 
  Cpu, 
  CheckCircle,
  ChevronRight,
  Database,
  Server,
  Layers,
  GraduationCap,
  Zap
} from 'lucide-react';
import { PERSONAL_INFO, PROJECTS, EDUCATION } from '../constants/portfolioData';
import { soundFx } from '../utils/audio';

interface HomeProps {
  onOpenResumeModal: () => void;
  onOpenCLI: () => void;
  onSelectProject: (p: typeof PROJECTS[0]) => void;
}

export const Home: React.FC<HomeProps> = ({ onOpenResumeModal, onOpenCLI, onSelectProject }) => {
  // Typing Effect
  const [typingIndex, setTypingIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Hero Card Interactive State
  const [activeHeroTab, setActiveHeroTab] = useState<'stack' | 'highlights' | 'terminal'>('stack');
  const [consoleOutput, setConsoleOutput] = useState<string>('Select a quick command above to view details.');

  useEffect(() => {
    const currentTitle = PERSONAL_INFO.typingTitles[typingIndex];
    const speed = isDeleting ? 40 : 80;

    const timer = setTimeout(() => {
      if (!isDeleting && displayText === currentTitle) {
        setTimeout(() => setIsDeleting(true), 1800);
      } else if (isDeleting && displayText === '') {
        setIsDeleting(false);
        setTypingIndex((prev) => (prev + 1) % PERSONAL_INFO.typingTitles.length);
      } else {
        setDisplayText(
          isDeleting
            ? currentTitle.substring(0, displayText.length - 1)
            : currentTitle.substring(0, displayText.length + 1)
        );
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, typingIndex]);

  return (
    <div className="space-y-24 pt-8 pb-16">
      
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center pt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Intro */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6 text-left"
          >
            {/* Status Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill border border-emerald-500/30 text-emerald-400 text-xs font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span>Available for Software Engineering Internships & Full-Time Roles</span>
            </div>

            {/* Main Greeting Headline */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-[1.1]">
                Hi, I'm <span className="text-gradient-primary">{PERSONAL_INFO.name}</span>
              </h1>
              
              {/* Typing Effect */}
              <div className="h-10 flex items-center text-xl sm:text-2xl font-mono text-purple-400 font-semibold">
                <span>{displayText}</span>
                <span className="w-2 h-6 bg-blue-500 ml-1 animate-pulse" />
              </div>
            </div>

            <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
              Computer Engineering student at <strong className="text-white font-semibold">Dr. D. Y. Patil Institute of Technology</strong> (CGPA 9.15/10) crafting scalable MERN stack web applications, REST APIs, and data science solutions.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => {
                  soundFx.playPop();
                  onOpenResumeModal();
                }}
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 via-blue-500 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold text-sm flex items-center gap-2 shadow-xl shadow-blue-500/25 hover:shadow-blue-500/40 hover:-translate-y-0.5 transition-all duration-200 active:scale-95"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </button>

              <Link
                to="/projects"
                onClick={() => soundFx.playClick()}
                className="px-6 py-3.5 rounded-xl glass-panel hover:bg-slate-800/80 border border-slate-700/80 text-white font-semibold text-sm flex items-center gap-2 hover:-translate-y-0.5 transition-all duration-200"
              >
                <Briefcase className="w-4 h-4 text-blue-400" />
                <span>View Projects</span>
              </Link>

              <Link
                to="/contact"
                onClick={() => soundFx.playClick()}
                className="px-6 py-3.5 rounded-xl bg-blue-950/40 border border-blue-500/30 hover:border-blue-500/60 text-blue-300 font-semibold text-sm flex items-center gap-2 hover:-translate-y-0.5 transition-all duration-200"
              >
                <Mail className="w-4 h-4 text-purple-400" />
                <span>Hire Me</span>
              </Link>
            </div>

            {/* Social & Location Row */}
            <div className="pt-6 border-t border-slate-800/80 flex flex-wrap items-center gap-6 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-red-400" />
                <span>{PERSONAL_INFO.location}</span>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-blue-500/50 transition-colors"
                  title="GitHub Profile"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-blue-500/50 transition-colors"
                  title="LinkedIn Profile"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-blue-500/50 transition-colors"
                  title="Direct Email"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Interactive Dev Showcase Hub */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative group w-full max-w-md">
              {/* Animated Glowing Outer Aura */}
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-r from-blue-600 via-purple-600 to-emerald-500 opacity-30 blur-xl group-hover:opacity-50 transition-opacity duration-500" />

              {/* Glass Interactive Card */}
              <div className="relative rounded-2xl glass-card overflow-hidden border border-slate-700/80 shadow-2xl bg-slate-950/90">
                
                {/* Hub Navigation Header */}
                <div className="px-3 py-2.5 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 shrink-0">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                  </div>

                  {/* Tab Selector Buttons */}
                  <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-[11px] font-mono">
                    <button
                      onClick={() => { soundFx.playClick(); setActiveHeroTab('stack'); }}
                      className={`px-2.5 py-1 rounded-lg transition-all flex items-center gap-1.5 ${
                        activeHeroTab === 'stack' 
                          ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-bold shadow-md shadow-blue-500/20' 
                          : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                      }`}
                    >
                      <Layers className="w-3 h-3" />
                      <span>Stack</span>
                    </button>

                    <button
                      onClick={() => { soundFx.playClick(); setActiveHeroTab('highlights'); }}
                      className={`px-2.5 py-1 rounded-lg transition-all flex items-center gap-1.5 ${
                        activeHeroTab === 'highlights' 
                          ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold shadow-md shadow-purple-500/20' 
                          : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                      }`}
                    >
                      <Sparkles className="w-3 h-3" />
                      <span>Highlights</span>
                    </button>

                    <button
                      onClick={() => { soundFx.playClick(); setActiveHeroTab('terminal'); }}
                      className={`px-2.5 py-1 rounded-lg transition-all flex items-center gap-1.5 ${
                        activeHeroTab === 'terminal' 
                          ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold shadow-md shadow-emerald-500/20' 
                          : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                      }`}
                    >
                      <Terminal className="w-3 h-3" />
                      <span>Console</span>
                    </button>
                  </div>
                </div>

                {/* TAB 1: MERN Stack Architecture Grid */}
                {activeHeroTab === 'stack' && (
                  <div className="p-4 sm:p-5 space-y-3.5 animate-fadeIn">
                    <div className="flex items-center justify-between text-xs font-mono text-slate-400 pb-2 border-b border-slate-800/80">
                      <span className="flex items-center gap-1.5 text-blue-400 font-bold">
                        <Zap className="w-3.5 h-3.5 text-blue-400" /> Core MERN Architecture
                      </span>
                      <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20 font-mono">
                        Production Ready
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-cyan-500/40 transition-all group/card">
                        <div className="flex items-center gap-2 mb-1">
                          <div className="p-1.5 rounded-lg bg-cyan-500/10 text-cyan-400 group-hover/card:scale-110 transition-transform">
                            <Code2 className="w-4 h-4" />
                          </div>
                          <div>
                            <h4 className="text-xs font-bold text-white font-mono">React.js</h4>
                            <span className="text-[10px] text-slate-400 font-mono">Frontend</span>
                          </div>
                        </div>
                        <p className="text-[10px] text-slate-400 leading-tight">Modern Hooks, Tailwind CSS, Responsive UI</p>
                      </div>

                      <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-emerald-500/40 transition-all group/card">
                        <div className="flex items-center gap-2 mb-1">
                          <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 group-hover/card:scale-110 transition-transform">
                            <Server className="w-4 h-4" />
                          </div>
                          <div>
                            <h4 className="text-xs font-bold text-white font-mono">Node.js</h4>
                            <span className="text-[10px] text-slate-400 font-mono">Runtime</span>
                          </div>
                        </div>
                        <p className="text-[10px] text-slate-400 leading-tight">Async I/O, NPM packages, High Performance</p>
                      </div>

                      <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-purple-500/40 transition-all group/card">
                        <div className="flex items-center gap-2 mb-1">
                          <div className="p-1.5 rounded-lg bg-purple-500/10 text-purple-400 group-hover/card:scale-110 transition-transform">
                            <Cpu className="w-4 h-4" />
                          </div>
                          <div>
                            <h4 className="text-xs font-bold text-white font-mono">Express.js</h4>
                            <span className="text-[10px] text-slate-400 font-mono">REST API</span>
                          </div>
                        </div>
                        <p className="text-[10px] text-slate-400 leading-tight">REST Endpoints, Middleware, JWT Auth</p>
                      </div>

                      <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-green-500/40 transition-all group/card">
                        <div className="flex items-center gap-2 mb-1">
                          <div className="p-1.5 rounded-lg bg-green-500/10 text-green-400 group-hover/card:scale-110 transition-transform">
                            <Database className="w-4 h-4" />
                          </div>
                          <div>
                            <h4 className="text-xs font-bold text-white font-mono">MongoDB</h4>
                            <span className="text-[10px] text-slate-400 font-mono">NoSQL DB</span>
                          </div>
                        </div>
                        <p className="text-[10px] text-slate-400 leading-tight">Aggregations, Schemas, Cloud Atlas</p>
                      </div>
                    </div>

                    <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-[11px] font-mono">
                      <span className="text-slate-400">Additional Stack:</span>
                      <div className="flex items-center gap-1.5 text-blue-300 font-medium">
                        <span>Java</span> • <span>Python</span> • <span>MySQL</span> • <span>Git</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 2: Academic & Achievement Highlights */}
                {activeHeroTab === 'highlights' && (
                  <div className="p-4 sm:p-5 space-y-2.5 animate-fadeIn">
                    <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400 shrink-0 mt-0.5">
                        <GraduationCap className="w-4 h-4" />
                      </div>
                      <div className="space-y-0.5">
                        <h4 className="text-xs font-bold text-white">{EDUCATION.institution}</h4>
                        <p className="text-[11px] text-slate-300">{EDUCATION.degree} (2023–2027)</p>
                        <span className="inline-block mt-1 px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-mono font-bold text-[10px] border border-emerald-500/20">
                          CGPA: 9.15 / 10 (High Distinction)
                        </span>
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 shrink-0 mt-0.5">
                        <Award className="w-4 h-4" />
                      </div>
                      <div className="space-y-0.5">
                        <h4 className="text-xs font-bold text-white">2nd Rank Winner — Web-Fusion 2025</h4>
                        <p className="text-[11px] text-slate-400">National level full-stack web hackathon</p>
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400 shrink-0 mt-0.5">
                        <Briefcase className="w-4 h-4" />
                      </div>
                      <div className="space-y-0.5">
                        <h4 className="text-xs font-bold text-white">Full-Stack Developer Intern — 20s Developers</h4>
                        <p className="text-[11px] text-slate-400">REST APIs, Express, MongoDB, Auth, Cloudinary</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* TAB 3: Interactive Quick Console */}
                {activeHeroTab === 'terminal' && (
                  <div className="p-4 sm:p-5 space-y-3 font-mono text-xs animate-fadeIn">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-slate-400 text-[11px] mr-1">Quick Command:</span>
                      {[
                        { cmd: 'status', label: '> status' },
                        { cmd: 'stack', label: '> stack' },
                        { cmd: 'gpa', label: '> gpa' },
                        { cmd: 'contact', label: '> contact' }
                      ].map((item) => (
                        <button
                          key={item.cmd}
                          onClick={() => {
                            soundFx.playClick();
                            if (item.cmd === 'status') setConsoleOutput('Status: Actively seeking Software Engineering Internships & Full-Time opportunities.');
                            if (item.cmd === 'stack') setConsoleOutput('Tech Stack: MongoDB, Express.js, React.js, Node.js, REST APIs, Java, Python, SQL.');
                            if (item.cmd === 'gpa') setConsoleOutput('Academic Record: CGPA 9.15/10 (Dr. D. Y. Patil Inst of Tech) | 10th: 94.40%.');
                            if (item.cmd === 'contact') setConsoleOutput(`Email: ${PERSONAL_INFO.email} | Location: Pune, Maharashtra, India`);
                          }}
                          className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-blue-400 hover:text-cyan-300 transition-colors text-[11px] font-semibold"
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>

                    <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 min-h-[85px] leading-relaxed flex items-center shadow-inner">
                      <p className="text-emerald-400 font-mono text-[11px]">
                        <span className="text-slate-500 mr-2">$</span>
                        {consoleOutput}
                      </p>
                    </div>
                  </div>
                )}

                {/* Footer Bar */}
                <div className="px-4 py-2.5 bg-slate-900/90 border-t border-slate-800 flex items-center justify-between text-[11px] font-mono">
                  <span className="flex items-center gap-1.5 text-slate-300">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span>Open to Work</span>
                  </span>
                  <button 
                    onClick={() => { soundFx.playClick(); onOpenCLI(); }}
                    className="text-blue-400 hover:text-cyan-300 flex items-center gap-1 hover:underline transition-colors font-medium"
                  >
                    <span>Full Terminal</span>
                    <ChevronRight className="w-3 h-3" />
                  </button>
                </div>

              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* Statistics Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 p-6 rounded-2xl glass-card border border-slate-800">
          {PERSONAL_INFO.stats.map((st, idx) => (
            <div key={idx} className="p-3 text-center space-y-1 border-r border-slate-800/80 last:border-none">
              <div className="text-2xl sm:text-3xl font-extrabold text-blue-400 font-mono tracking-tight">
                {st.value}
              </div>
              <div className="text-xs font-semibold text-white">{st.label}</div>
              <div className="text-[10px] text-slate-400 font-mono">{st.suffix}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-purple-500/10 text-purple-400 text-xs font-mono mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Handcrafted Solutions</span>
            </div>
            <h2 className="text-3xl font-extrabold text-white tracking-tight">
              Featured Engineering Projects
            </h2>
          </div>

          <Link
            to="/projects"
            onClick={() => soundFx.playClick()}
            className="inline-flex items-center gap-1.5 text-xs font-mono text-blue-400 hover:text-blue-300 font-semibold group"
          >
            <span>View All {PROJECTS.length} Projects</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.filter(p => p.featured).slice(0, 3).map((project) => (
            <div
              key={project.id}
              onClick={() => {
                soundFx.playPop();
                onSelectProject(project);
              }}
              className="glass-card rounded-2xl overflow-hidden border border-slate-800 hover:border-blue-500/40 cursor-pointer group flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5"
            >
              <div>
                {/* Project Image */}
                <div className="relative h-48 w-full bg-slate-900 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    onError={(e) => {
                      e.currentTarget.src = 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1200&q=80';
                    }}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1d] via-transparent to-transparent opacity-80" />
                  
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded-md bg-slate-900/80 backdrop-blur-md text-blue-400 border border-blue-500/30 text-[10px] font-mono font-bold uppercase">
                      {project.category}
                    </span>

                    {project.id === 'e-commerce-web-app' && (
                      <span className="px-2 py-0.5 rounded-md bg-amber-500/90 text-slate-950 font-mono text-[10px] font-extrabold flex items-center gap-1 shadow-md">
                        <span>🛍️</span> Amazon & Flipkart Style
                      </span>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 space-y-3">
                  <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.tags.slice(0, 4).map((t) => (
                      <span key={t} className="px-2 py-0.5 rounded bg-slate-800/90 text-[10px] font-mono text-slate-300">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-5 pt-0 flex items-center justify-between text-xs text-blue-400 font-semibold border-t border-slate-800/60 mt-3 pt-3">
                <span>View Interactive Sandbox</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tech Stack Matrix Quick Teaser */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 rounded-2xl glass-card border border-slate-800 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-2 text-center lg:text-left">
            <h3 className="text-xl font-extrabold text-white">
              Full-Stack & Embedded Engineering Capability
            </h3>
            <p className="text-xs text-slate-400 max-w-xl">
              From low-level C memory allocation and micro-controller drivers to modern MERN cloud microservices and Docker containers.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2 max-w-md">
            {['C++', 'Python', 'React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Docker', 'REST APIs', 'Git'].map((tech) => (
              <span key={tech} className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono text-slate-200">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};
