import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal as TerminalIcon, X, Maximize2, Minimize2, CornerDownLeft, Sparkles } from 'lucide-react';
import { PERSONAL_INFO, SKILLS, PROJECTS } from '../constants/portfolioData';
import { soundFx } from '../utils/audio';

interface InteractiveCLIProps {
  isOpen: boolean;
  onClose: () => void;
}

interface CommandLog {
  id: string;
  command: string;
  output: React.ReactNode;
  time: string;
}

export const InteractiveCLI: React.FC<InteractiveCLIProps> = ({ isOpen, onClose }) => {
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState<CommandLog[]>([
    {
      id: 'welcome',
      command: 'welcome',
      output: (
        <div className="text-slate-300 space-y-1">
          <p className="text-blue-400 font-bold">{PERSONAL_INFO.name} Developer Terminal v2.4.0</p>
          <p className="text-xs text-slate-400">Type <span className="text-purple-400 font-mono font-semibold">help</span> to view available system commands.</p>
        </div>
      ),
      time: new Date().toLocaleTimeString()
    }
  ]);
  const [isMaximized, setIsMaximized] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = inputVal.trim().toLowerCase();
    if (!cmd) return;

    soundFx.playClick(800, 0.03);
    const newLogId = Date.now().toString();
    const timestamp = new Date().toLocaleTimeString();

    let outputNode: React.ReactNode = null;

    switch (cmd) {
      case 'help':
        outputNode = (
          <div className="space-y-1 text-xs">
            <p className="text-purple-400 font-semibold mb-2">Available Commands:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 font-mono">
              <div><span className="text-blue-400 font-bold">about</span> - Brief developer profile</div>
              <div><span className="text-blue-400 font-bold">skills</span> - List technical skills</div>
              <div><span className="text-blue-400 font-bold">projects</span> - View featured projects</div>
              <div><span className="text-blue-400 font-bold">contact</span> - Display contact channels</div>
              <div><span className="text-blue-400 font-bold">education</span> - University & degree info</div>
              <div><span className="text-blue-400 font-bold">clear</span> - Clear terminal logs</div>
              <div><span className="text-blue-400 font-bold">matrix</span> - Digital rain easter egg</div>
              <div><span className="text-blue-400 font-bold">exit</span> - Close CLI window</div>
            </div>
          </div>
        );
        break;

      case 'about':
        outputNode = (
          <div className="text-xs text-slate-300 space-y-1">
            <p className="font-semibold text-blue-400">{PERSONAL_INFO.name} - {PERSONAL_INFO.title}</p>
            <p>{PERSONAL_INFO.bio}</p>
            <p className="text-slate-400">GPA: {PERSONAL_INFO.gpa} | Location: {PERSONAL_INFO.location}</p>
          </div>
        );
        break;

      case 'skills':
        outputNode = (
          <div className="text-xs space-y-1">
            <p className="text-blue-400 font-semibold mb-1">Top Tech Stack:</p>
            <div className="flex flex-wrap gap-1.5">
              {SKILLS.slice(0, 14).map((s) => (
                <span key={s.name} className="px-2 py-0.5 bg-slate-800 text-blue-300 rounded text-[11px] font-mono">
                  {s.name} ({s.level}%)
                </span>
              ))}
            </div>
          </div>
        );
        break;

      case 'projects':
        outputNode = (
          <div className="text-xs space-y-2">
            <p className="text-purple-400 font-semibold">Featured Repositories:</p>
            {PROJECTS.map((p, idx) => (
              <div key={p.id} className="border-l-2 border-blue-500 pl-2">
                <p className="text-white font-bold">{idx + 1}. {p.title}</p>
                <p className="text-slate-400 text-[11px]">{p.tagline}</p>
              </div>
            ))}
          </div>
        );
        break;

      case 'contact':
        outputNode = (
          <div className="text-xs space-y-1">
            <p className="text-emerald-400 font-semibold">Contact Details:</p>
            <p>Email: <a href={`mailto:${PERSONAL_INFO.email}`} className="text-blue-400 underline">{PERSONAL_INFO.email}</a></p>
            <p>GitHub: {PERSONAL_INFO.github}</p>
            <p>LinkedIn: {PERSONAL_INFO.linkedin}</p>
          </div>
        );
        break;

      case 'education':
        outputNode = (
          <div className="text-xs text-slate-300">
            <p className="text-blue-400 font-bold">{PERSONAL_INFO.degree}</p>
            <p className="text-slate-400">{PERSONAL_INFO.university} ({PERSONAL_INFO.graduationYear})</p>
            <p className="text-emerald-400 mt-1">GPA: {PERSONAL_INFO.gpa}</p>
          </div>
        );
        break;

      case 'clear':
        setHistory([]);
        setInputVal('');
        return;

      case 'matrix':
        outputNode = (
          <div className="text-emerald-400 font-mono text-[11px] leading-tight space-y-1">
            <p>01000001 01001100 01000101 01011000 00100000 01010010 01001001 01010110 01000101 01010010 01000001</p>
            <p>SYSTEM INITIALIZED: Hardware + MERN Architecture Synchronized.</p>
            <p className="text-white">"There are 10 types of people: those who understand binary and those who don't."</p>
          </div>
        );
        break;

      case 'exit':
      case 'quit':
        onClose();
        setInputVal('');
        return;

      default:
        outputNode = (
          <div className="text-xs text-red-400">
            Command not recognized: '<span className="font-bold">{cmd}</span>'. Type <span className="text-purple-400 font-bold">help</span> for command list.
          </div>
        );
        break;
    }

    setHistory((prev) => [
      ...prev,
      {
        id: newLogId,
        command: cmd,
        output: outputNode,
        time: timestamp
      }
    ]);
    setInputVal('');
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className={`w-full bg-[#0a0f1d] border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden flex flex-col transition-all duration-200 ${
            isMaximized ? 'h-[92vh] max-w-6xl' : 'max-w-2xl h-[520px]'
          }`}
        >
          {/* CLI Top Titlebar */}
          <div className="px-4 py-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between select-none">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5">
                <button onClick={onClose} className="w-3 h-3 rounded-full bg-red-500 hover:opacity-80" />
                <button onClick={() => setIsMaximized(!isMaximized)} className="w-3 h-3 rounded-full bg-yellow-500 hover:opacity-80" />
                <button onClick={() => setIsMaximized(!isMaximized)} className="w-3 h-3 rounded-full bg-green-500 hover:opacity-80" />
              </div>
              <span className="text-xs font-mono text-slate-400 ml-2 flex items-center gap-1.5">
                <TerminalIcon className="w-3.5 h-3.5 text-blue-400" />
                alex@rivera-workstation:~
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsMaximized(!isMaximized)}
                className="p-1 rounded text-slate-400 hover:text-white"
              >
                {isMaximized ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
              </button>
              <button
                onClick={onClose}
                className="p-1 rounded text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Terminal Body */}
          <div className="flex-1 p-4 overflow-y-auto font-mono text-sm space-y-4 bg-[#030712]/90">
            {history.map((log) => (
              <div key={log.id} className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-emerald-400 font-bold">alex@rivera</span>
                  <span className="text-slate-500">:</span>
                  <span className="text-blue-400">~</span>
                  <span className="text-slate-300 font-semibold">$ {log.command}</span>
                  <span className="text-[10px] text-slate-600 ml-auto">{log.time}</span>
                </div>
                <div className="pl-4 border-l border-slate-800">
                  {log.output}
                </div>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          {/* CLI Input Prompt Bar */}
          <form onSubmit={handleCommand} className="p-3 bg-slate-900/90 border-t border-slate-800 flex items-center gap-2">
            <span className="text-emerald-400 font-mono text-xs font-bold pl-1">$</span>
            <input
              ref={inputRef}
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="Type 'help', 'projects', 'skills', 'about'..."
              className="flex-1 bg-transparent border-none outline-none font-mono text-xs text-white placeholder:text-slate-600"
            />
            <button type="submit" className="p-1.5 text-blue-400 hover:text-blue-300">
              <CornerDownLeft className="w-4 h-4" />
            </button>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
