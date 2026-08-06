import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Search, 
  Cpu, 
  Terminal, 
  Code, 
  FileCode, 
  ShieldCheck, 
  Binary, 
  Atom, 
  Layout, 
  Palette, 
  Wind, 
  Grid, 
  Server, 
  Network, 
  Database, 
  HardDrive, 
  Table, 
  GitBranch, 
  Github, 
  Code2, 
  Send, 
  Box, 
  Cloud, 
  Image as ImageIcon,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { SKILLS } from '../constants/portfolioData';
import { Skill } from '../types';
import { soundFx } from '../utils/audio';

export const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);

  const categories = ['All', 'Programming', 'Frontend', 'Backend', 'Database', 'AI & ML', 'Tools'];

  const filteredSkills = SKILLS.filter((s) => {
    const matchesCategory = activeCategory === 'All' || s.category === activeCategory;
    const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          s.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Cpu': return Cpu;
      case 'Terminal': return Terminal;
      case 'Code': return Code;
      case 'FileCode': return FileCode;
      case 'ShieldCode': return ShieldCheck;
      case 'Binary': return Binary;
      case 'Atom': return Atom;
      case 'Layout': return Layout;
      case 'Palette': return Palette;
      case 'Wind': return Wind;
      case 'Grid': return Grid;
      case 'Server': return Server;
      case 'Network': return Network;
      case 'Database': return Database;
      case 'HardDrive': return HardDrive;
      case 'Table': return Table;
      case 'GitBranch': return GitBranch;
      case 'Github': return Github;
      case 'Code2': return Code2;
      case 'Send': return Send;
      case 'Box': return Box;
      case 'Cloud': return Cloud;
      case 'Image': return ImageIcon;
      default: return Code;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Header */}
      <div className="space-y-3 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-purple-500/10 text-purple-400 text-xs font-mono">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Technical Proficiency</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Skills & Technology Matrix
        </h1>
        <p className="text-sm text-slate-300">
          Categorized technical skills spanning low-level C/C++ memory management, high-level MERN stack, database design, and cloud tools.
        </p>
      </div>

      {/* Filter & Search Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Category Tabs */}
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
                  : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative max-w-xs w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search skill (e.g., C++, React, Docker)..."
            className="w-full pl-10 pr-4 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500/50"
          />
        </div>
      </div>

      {/* Skills Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredSkills.map((skill) => {
          const IconComponent = getIcon(skill.iconName);
          return (
            <div
              key={skill.name}
              onClick={() => {
                soundFx.playPop();
                setSelectedSkill(skill);
              }}
              className="glass-card p-5 rounded-2xl border border-slate-800/80 hover:border-blue-500/40 cursor-pointer group space-y-4 transition-all duration-200 hover:-translate-y-1"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-blue-400 group-hover:text-purple-400 group-hover:border-purple-500/40 transition-colors">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-sm group-hover:text-blue-400 transition-colors">
                      {skill.name}
                    </h3>
                    <span className="text-[10px] text-slate-400 font-mono">
                      {skill.category} • {skill.experience}
                    </span>
                  </div>
                </div>

                <span className="text-xs font-mono font-bold text-blue-400">
                  {skill.level}%
                </span>
              </div>

              {/* Progress Bar */}
              <div className="space-y-1">
                <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-500"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>

              <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                {skill.description}
              </p>

              <div className="flex flex-wrap gap-1 pt-1">
                {skill.popularUses.map((use) => (
                  <span key={use} className="px-2 py-0.5 rounded bg-slate-900 text-[10px] text-slate-400 font-mono">
                    {use}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Skill Quick Detail Popup */}
      {selectedSkill && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="w-full max-w-md bg-[#0a0f1d] border border-slate-800 rounded-2xl p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/30 text-blue-400">
                  {React.createElement(getIcon(selectedSkill.iconName), { className: 'w-6 h-6' })}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">{selectedSkill.name}</h3>
                  <span className="text-xs font-mono text-slate-400">{selectedSkill.category} ({selectedSkill.experience})</span>
                </div>
              </div>

              <button
                onClick={() => setSelectedSkill(null)}
                className="text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed bg-slate-900/80 p-3 rounded-xl border border-slate-800">
              {selectedSkill.description}
            </p>

            <div>
              <span className="text-xs font-mono text-purple-400 font-bold block mb-2">Key Use Cases:</span>
              <div className="space-y-1.5">
                {selectedSkill.popularUses.map((u) => (
                  <div key={u} className="flex items-center gap-2 text-xs text-slate-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{u}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => setSelectedSkill(null)}
              className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-semibold mt-2"
            >
              Close
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
