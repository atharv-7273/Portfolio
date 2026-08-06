import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Briefcase, ExternalLink, Github, Sparkles, ArrowRight, Play, Sliders } from 'lucide-react';
import { PROJECTS } from '../constants/portfolioData';
import { Project } from '../types';
import { soundFx } from '../utils/audio';

interface ProjectsProps {
  onSelectProject: (p: Project) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ onSelectProject }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'Full Stack', 'AI & ML', 'IoT & Embedded', 'Hackathon'];

  const filteredProjects = PROJECTS.filter((p) => {
    const matchesCat = activeCategory === 'All' || p.category === activeCategory;
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCat && matchesSearch;
  });

  const featuredProject = PROJECTS.find(p => p.id === 'e-commerce-web-app' || p.id === 'mern-ecommerce') || PROJECTS[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Header */}
      <div className="space-y-3 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-blue-500/10 text-blue-400 text-xs font-mono">
          <Briefcase className="w-3.5 h-3.5" />
          <span>Portfolio Showcase</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Featured Engineering Projects
        </h1>
        <p className="text-sm text-slate-300">
          Full-stack web applications, edge AI systems, and national hackathon winning IoT projects. Click any project to open its live interactive sandbox.
        </p>
      </div>

      {/* Featured Project Hero Card Banner */}
      {featuredProject && (
        <div className="glass-card rounded-2xl overflow-hidden border border-slate-800 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-mono font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Flagship Full Stack Project</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {featuredProject.title}
            </h2>

            <p className="text-sm text-slate-300 leading-relaxed">
              {featuredProject.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {featuredProject.tags.map(t => (
                <span key={t} className="px-2.5 py-1 rounded bg-slate-900 text-xs font-mono text-blue-300 border border-slate-800">
                  {t}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => {
                  soundFx.playPop();
                  onSelectProject(featuredProject);
                }}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold text-xs flex items-center gap-2 shadow-lg shadow-blue-500/20"
              >
                <Play className="w-3.5 h-3.5 fill-white" />
                <span>Launch Interactive Demo</span>
              </button>

              <a
                href={featuredProject.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white text-xs font-semibold flex items-center gap-1.5"
              >
                <Github className="w-4 h-4" />
                <span>Source Code</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 h-64 rounded-xl overflow-hidden bg-slate-900 border border-slate-800 relative group">
            <img
              src={featuredProject.image}
              alt={featuredProject.title}
              onError={(e) => {
                e.currentTarget.src = 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1200&q=80';
              }}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1d] via-transparent to-transparent" />
            
            {/* E-Commerce Amazon & Flipkart Modern Digital Marketplace Badge */}
            {featuredProject.id === 'e-commerce-web-app' && (
              <div className="absolute bottom-3 left-3 right-3 p-2.5 rounded-xl bg-slate-950/90 backdrop-blur-md border border-amber-500/30 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white font-bold text-xs shadow-md">
                    🛍️
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white font-mono">Amazon & Flipkart Style Platform</p>
                    <p className="text-[10px] text-amber-400 font-mono">MERN • JWT Auth • Cart • Admin</p>
                  </div>
                </div>
                <span className="px-2 py-1 rounded bg-amber-500/20 text-amber-300 font-mono text-[10px] font-bold border border-amber-500/40">
                  LIVE STORE
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Filter and Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-slate-900/80 border border-slate-800">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                soundFx.playClick();
                setActiveCategory(cat);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/20'
                  : 'text-slate-400 hover:text-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative max-w-xs w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by project name or tech..."
            className="w-full pl-10 pr-4 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500/50"
          />
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            onClick={() => {
              soundFx.playPop();
              onSelectProject(project);
            }}
            className="glass-card rounded-2xl overflow-hidden border border-slate-800/80 hover:border-blue-500/40 cursor-pointer group flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5"
          >
            <div>
              {/* Image */}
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
                  <span className="px-2.5 py-1 rounded-md bg-slate-900/90 backdrop-blur-md text-blue-400 border border-blue-500/30 text-[10px] font-mono font-bold uppercase">
                    {project.category}
                  </span>

                  {project.id === 'e-commerce-web-app' && (
                    <span className="px-2 py-0.5 rounded-md bg-amber-500/90 text-slate-950 font-mono text-[10px] font-extrabold flex items-center gap-1 shadow-md">
                      <span>🛍️</span> Amazon & Flipkart Style
                    </span>
                  )}
                </div>
              </div>

              {/* Body */}
              <div className="p-5 space-y-3">
                <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Badges */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.tags.map((t) => (
                    <span key={t} className="px-2 py-0.5 rounded bg-slate-900 text-[10px] font-mono text-slate-300 border border-slate-800/80">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="p-5 pt-0 flex items-center justify-between text-xs text-blue-400 font-semibold border-t border-slate-800/60 mt-3 pt-3">
              <span className="flex items-center gap-1">
                <Sliders className="w-3.5 h-3.5 text-purple-400" />
                <span>Try Interactive Sandbox</span>
              </span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
