import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BackgroundEffects } from './components/BackgroundEffects';
import { InteractiveCLI } from './components/InteractiveCLI';
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';

import { Home } from './pages/Home';
import { About } from './pages/About';
import { Skills } from './pages/Skills';
import { Projects } from './pages/Projects';
import { Experience } from './pages/Experience';
import { Achievements } from './pages/Achievements';
import { Certifications } from './pages/Certifications';
import { ResumePage } from './pages/Resume';
import { Contact } from './pages/Contact';

import { Project } from './types';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  const [cliOpen, setCliOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Global Keyboard Listener for ~ key to toggle CLI
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === '`' || e.key === '~') {
        // Only trigger if user is not typing in an input or textarea
        const targetTag = (e.target as HTMLElement)?.tagName?.toLowerCase();
        if (targetTag !== 'input' && targetTag !== 'textarea') {
          e.preventDefault();
          setCliOpen((prev) => !prev);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <Router>
      <ScrollToTop />
      <div className="relative min-h-screen text-slate-100 flex flex-col justify-between selection:bg-blue-500/30 selection:text-blue-200">
        
        {/* Background Particles & Grid Glow */}
        <BackgroundEffects particlesEnabled={true} />

        {/* Header Navbar */}
        <Navbar 
          onOpenCLI={() => setCliOpen(true)}
          onOpenResumeModal={() => setResumeOpen(true)}
        />

        {/* Page Main View Container */}
        <main className="relative z-10 pt-20 flex-1">
          <Routes>
            <Route 
              path="/" 
              element={
                <Home 
                  onOpenResumeModal={() => setResumeOpen(true)}
                  onOpenCLI={() => setCliOpen(true)}
                  onSelectProject={(p) => setSelectedProject(p)}
                />
              } 
            />
            <Route path="/about" element={<About />} />
            <Route path="/skills" element={<Skills />} />
            <Route 
              path="/projects" 
              element={<Projects onSelectProject={(p) => setSelectedProject(p)} />} 
            />
            <Route path="/experience" element={<Experience />} />
            <Route path="/achievements" element={<Achievements />} />
            <Route path="/certifications" element={<Certifications />} />
            <Route 
              path="/resume" 
              element={<ResumePage onOpenResumeModal={() => setResumeOpen(true)} />} 
            />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        {/* Global Footer */}
        <Footer onOpenCLI={() => setCliOpen(true)} />

        {/* Modals */}
        <InteractiveCLI 
          isOpen={cliOpen} 
          onClose={() => setCliOpen(false)} 
        />

        <ProjectModal 
          project={selectedProject} 
          onClose={() => setSelectedProject(null)} 
        />

        <ResumeModal 
          isOpen={resumeOpen} 
          onClose={() => setResumeOpen(false)} 
        />

      </div>
    </Router>
  );
}
