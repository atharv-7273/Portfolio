import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Terminal, 
  Menu, 
  X, 
  Volume2, 
  VolumeX, 
  Download, 
  Code2, 
  User, 
  Briefcase, 
  Award, 
  FileText, 
  Mail, 
  CheckCircle,
  Cpu
} from 'lucide-react';
import { soundFx } from '../utils/audio';
import { PERSONAL_INFO } from '../constants/portfolioData';

interface NavbarProps {
  onOpenCLI: () => void;
  onOpenResumeModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenCLI, onOpenResumeModal }) => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolledPercent = (winScroll / height) * 100;
      setScrollProgress(scrolledPercent || 0);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', path: '/', icon: Code2 },
    { name: 'About', path: '/about', icon: User },
    { name: 'Skills', path: '/skills', icon: Cpu },
    { name: 'Projects', path: '/projects', icon: Briefcase },
    { name: 'Experience', path: '/experience', icon: CheckCircle },
    { name: 'Achievements', path: '/achievements', icon: Award },
    { name: 'Certifications', path: '/certifications', icon: Award },
    { name: 'Resume', path: '/resume', icon: FileText },
    { name: 'Contact', path: '/contact', icon: Mail }
  ];

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    soundFx.soundEnabled = next;
    if (next) soundFx.playSuccess();
  };

  const handleNavClick = () => {
    soundFx.playClick();
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Top Scroll Progress Indicator */}
      <div className="fixed top-0 left-0 w-full h-[2px] bg-slate-900 z-50">
        <div 
          className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-400 transition-all duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <header className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
        scrolled ? 'py-3 glass-panel border-b border-slate-800/80 shadow-2xl' : 'py-5 bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link 
            to="/" 
            onClick={handleNavClick}
            className="flex items-center gap-2 group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center text-white font-mono font-bold text-lg shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform duration-200">
              &lt;AK/&gt;
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-slate-100 tracking-tight group-hover:text-blue-400 transition-colors">
                {PERSONAL_INFO.name}
              </span>
              <span className="text-[10px] text-slate-400 font-mono tracking-wider uppercase">
                Comp Engineer
              </span>
            </div>
          </Link>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center gap-1 glass-pill px-3 py-1.5 rounded-full border border-slate-800/80">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={handleNavClick}
                  onMouseEnter={() => soundFx.playHover()}
                  className={`relative px-3 py-1.5 text-xs font-medium rounded-full transition-all duration-200 ${
                    isActive 
                      ? 'text-white font-semibold' 
                      : 'text-slate-400 hover:text-slate-100'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-gradient-to-r from-blue-600/80 to-purple-600/80 rounded-full -z-10 shadow-md shadow-blue-500/25"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Controls */}
          <div className="hidden sm:flex items-center gap-2">
            {/* Terminal CLI Trigger Button */}
            <button
              onClick={() => {
                soundFx.playPop();
                onOpenCLI();
              }}
              title="Open Interactive Developer CLI (~ key)"
              className="px-3 py-2 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-800 hover:border-blue-500/50 text-slate-300 hover:text-blue-400 flex items-center gap-2 text-xs font-mono transition-all group"
            >
              <Terminal className="w-4 h-4 text-blue-400 group-hover:rotate-12 transition-transform" />
              <span>CLI</span>
              <kbd className="hidden md:inline-block px-1.5 py-0.5 text-[10px] bg-slate-800 border border-slate-700 rounded text-slate-400 font-mono">
                ~
              </kbd>
            </button>

            {/* Sound Toggle */}
            <button
              onClick={toggleSound}
              title={soundOn ? 'Disable Sound Effects' : 'Enable Sound Effects'}
              className="p-2 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
            >
              {soundOn ? <Volume2 className="w-4 h-4 text-blue-400" /> : <VolumeX className="w-4 h-4 text-slate-500" />}
            </button>

            {/* Quick Resume Button */}
            <button
              onClick={() => {
                soundFx.playPop();
                onOpenResumeModal();
              }}
              className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white text-xs font-semibold flex items-center gap-1.5 shadow-lg shadow-blue-500/20 hover:shadow-blue-500/35 transition-all duration-200 active:scale-95"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Resume</span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => {
                soundFx.playPop();
                onOpenCLI();
              }}
              className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-blue-400"
            >
              <Terminal className="w-4 h-4" />
            </button>

            <button
              onClick={() => {
                soundFx.playClick();
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-x-0 top-[65px] z-30 p-4 bg-[#030712]/95 backdrop-blur-2xl border-b border-slate-800 shadow-2xl lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={handleNavClick}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      isActive 
                        ? 'bg-blue-600/20 border border-blue-500/40 text-blue-400 font-semibold' 
                        : 'text-slate-300 hover:bg-slate-900/80 hover:text-white'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.name}</span>
                  </Link>
                );
              })}

              <div className="mt-4 pt-4 border-t border-slate-800 flex items-center justify-between gap-3">
                <button
                  onClick={() => {
                    handleNavClick();
                    onOpenResumeModal();
                  }}
                  className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs font-semibold flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Resume</span>
                </button>

                <button
                  onClick={toggleSound}
                  className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300"
                >
                  {soundOn ? <Volume2 className="w-4 h-4 text-blue-400" /> : <VolumeX className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
