import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Github, 
  ExternalLink, 
  CheckCircle2, 
  Cpu, 
  Play, 
  ShoppingCart, 
  Activity, 
  Layers, 
  Code2, 
  Sliders,
  Check
} from 'lucide-react';
import { Project } from '../types';
import { soundFx } from '../utils/audio';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'interactiveDemo' | 'architecture'>('overview');
  
  // Interactive Sandbox states
  // Ecommerce Demo
  const [cartCount, setCartCount] = useState(1);
  const [checkoutState, setCheckoutState] = useState<'idle' | 'processing' | 'success'>('idle');

  // IoT/Agri Demo
  const [soilMoisture, setSoilMoisture] = useState(42);
  const [irrigationOn, setIrrigationOn] = useState(false);

  // AI Crop Demo
  const [phVal, setPhVal] = useState(6.5);
  const [rainfallVal, setRainfallVal] = useState(140);

  // Rockfall Demo
  const [seismicFrequency, setSeismicFrequency] = useState(120);

  if (!project) return null;

  const handleCheckoutSim = () => {
    soundFx.playPop();
    setCheckoutState('processing');
    setTimeout(() => {
      setCheckoutState('success');
      soundFx.playSuccess();
    }, 1200);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="w-full max-w-4xl bg-[#0a0f1d] border border-slate-800 rounded-2xl shadow-2xl overflow-hidden my-auto flex flex-col max-h-[90vh]"
        >
          {/* Header Bar */}
          <div className="relative h-48 sm:h-64 w-full overflow-hidden bg-slate-900 flex-shrink-0">
            <img
              src={project.image}
              alt={project.title}
              onError={(e) => {
                e.currentTarget.src = 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1200&q=80';
              }}
              className="w-full h-full object-cover object-center opacity-70"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1d] via-[#0a0f1d]/50 to-transparent" />

            {/* Amazon & Flipkart E-Commerce Branding Badge in Modal */}
            {project.id === 'e-commerce-web-app' && (
              <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/90 backdrop-blur-md border border-amber-500/40 text-amber-300 font-mono text-xs font-bold shadow-lg">
                <span className="text-base">🛍️</span>
                <span>Amazon & Flipkart Inspired E-Commerce Platform</span>
              </div>
            )}

            {/* Close Button */}
            <button
              onClick={() => {
                soundFx.playPop();
                onClose();
              }}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-900/80 backdrop-blur-md border border-slate-700 text-slate-300 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Title & Tag */}
            <div className="absolute bottom-4 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <span className="px-2.5 py-1 text-[11px] font-mono font-semibold uppercase tracking-wider rounded-md bg-blue-500/20 text-blue-400 border border-blue-500/30">
                  {project.category}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-1.5 tracking-tight">
                  {project.title}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 rounded-xl bg-slate-900/90 border border-slate-700 text-slate-200 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs font-semibold flex items-center gap-1.5 shadow-lg shadow-blue-500/20 hover:opacity-95 transition-all"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Live Demo</span>
                </a>
              </div>
            </div>
          </div>

          {/* Modal Tabs */}
          <div className="flex items-center gap-2 px-6 pt-4 border-b border-slate-800 bg-slate-900/50 flex-shrink-0">
            <button
              onClick={() => {
                soundFx.playClick();
                setActiveTab('overview');
              }}
              className={`pb-3 px-3 text-xs font-semibold border-b-2 transition-all ${
                activeTab === 'overview'
                  ? 'border-blue-500 text-blue-400'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              Overview & Features
            </button>
            <button
              onClick={() => {
                soundFx.playClick();
                setActiveTab('interactiveDemo');
              }}
              className={`pb-3 px-3 text-xs font-semibold border-b-2 flex items-center gap-1.5 transition-all ${
                activeTab === 'interactiveDemo'
                  ? 'border-blue-500 text-blue-400'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <Play className="w-3.5 h-3.5 fill-blue-400 text-blue-400" />
              <span>Interactive Sandbox</span>
            </button>
            <button
              onClick={() => {
                soundFx.playClick();
                setActiveTab('architecture');
              }}
              className={`pb-3 px-3 text-xs font-semibold border-b-2 transition-all ${
                activeTab === 'architecture'
                  ? 'border-blue-500 text-blue-400'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              System Architecture
            </button>
          </div>

          {/* Tab Contents */}
          <div className="p-6 overflow-y-auto space-y-6 flex-1 text-slate-300">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-2">Description</h4>
                  <p className="text-sm text-slate-300 leading-relaxed">{project.fullDescription}</p>
                </div>

                {/* Metrics Grid */}
                {project.metrics && (
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3 font-semibold">Key Performance Metrics</h4>
                    <div className="grid grid-cols-3 gap-3">
                      {project.metrics.map((m, idx) => (
                        <div key={idx} className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-center">
                          <div className="text-lg font-bold text-blue-400 font-mono">{m.value}</div>
                          <div className="text-[11px] text-slate-400">{m.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Technologies */}
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3 font-semibold">Technologies Used</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((t) => (
                      <span key={t} className="px-3 py-1 rounded-lg bg-slate-800/80 border border-slate-700/80 text-xs font-mono text-slate-200">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'interactiveDemo' && (
              <div className="space-y-4 bg-slate-900/60 p-5 rounded-xl border border-slate-800">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <Sliders className="w-4 h-4 text-purple-400" />
                    <span className="text-xs font-mono font-bold text-white uppercase">Live Interactive Sandbox Simulator</span>
                  </div>
                  <span className="text-[11px] text-slate-400 font-mono">Client-side Simulation</span>
                </div>

                {project.demoType === 'ecommerce' && (
                  <div className="space-y-4">
                    <p className="text-xs text-slate-300">Test the checkout engine & inventory lock logic:</p>
                    <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                      <div>
                        <p className="font-bold text-white text-sm">Ultra High-End Noise Cancelling Headphones</p>
                        <p className="text-xs text-blue-400 font-mono mt-0.5">$299.00 USD (In Stock)</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => setCartCount(Math.max(1, cartCount - 1))}
                          className="w-7 h-7 rounded bg-slate-800 text-white flex items-center justify-center font-bold text-xs"
                        >-</button>
                        <span className="text-xs font-mono font-bold w-4 text-center">{cartCount}</span>
                        <button 
                          onClick={() => setCartCount(cartCount + 1)}
                          className="w-7 h-7 rounded bg-slate-800 text-white flex items-center justify-center font-bold text-xs"
                        >+</button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <span className="text-xs font-mono text-slate-400">Total: <strong className="text-white">${299 * cartCount}.00</strong></span>
                      <button
                        onClick={handleCheckoutSim}
                        disabled={checkoutState === 'processing'}
                        className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-xs font-semibold flex items-center gap-2"
                      >
                        {checkoutState === 'processing' ? (
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : checkoutState === 'success' ? (
                          <>
                            <Check className="w-4 h-4 text-white" />
                            <span>Payment Processed!</span>
                          </>
                        ) : (
                          <>
                            <ShoppingCart className="w-4 h-4" />
                            <span>Simulate Stripe Checkout</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}

                {project.demoType === 'collab' && (
                  <div className="space-y-3 font-mono text-xs">
                    <div className="flex items-center justify-between bg-slate-950 px-3 py-2 rounded-t-xl border border-slate-800 text-slate-400">
                      <span>main.cpp — Collaborative Session #481</span>
                      <span className="text-emerald-400 text-[10px]">● 3 Users Syncing</span>
                    </div>
                    <pre className="p-4 bg-slate-950 border border-slate-800 border-t-0 rounded-b-xl text-blue-300 overflow-x-auto leading-relaxed">
{`#include <iostream>
using namespace std;

int main() {
    cout << "Connected to DevCollab Realtime Node..." << endl;
    return 0;
}`}
                    </pre>
                  </div>
                )}

                {project.demoType === 'iot' && (
                  <div className="space-y-4 text-xs">
                    <p className="text-slate-300">Simulate Hardware Soil Sensor & Cloud Relay Trigger:</p>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Soil Moisture Telemetry:</span>
                        <span className="font-mono font-bold text-blue-400">{soilMoisture}%</span>
                      </div>
                      <input
                        type="range"
                        min="10"
                        max="90"
                        value={soilMoisture}
                        onChange={(e) => setSoilMoisture(Number(e.target.value))}
                        className="w-full accent-blue-500"
                      />
                    </div>

                    <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800">
                      <span>Automated Solenoid Valve:</span>
                      <button
                        onClick={() => {
                          soundFx.playPop();
                          setIrrigationOn(!irrigationOn);
                        }}
                        className={`px-3 py-1.5 rounded-lg font-mono text-xs font-bold transition-all ${
                          irrigationOn ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' : 'bg-slate-800 text-slate-400'
                        }`}
                      >
                        {irrigationOn ? 'VALVE OPEN (PUMP ACTIVE)' : 'VALVE CLOSED'}
                      </button>
                    </div>
                  </div>
                )}

                {project.demoType === 'crop' && (
                  <div className="space-y-4 text-xs">
                    <p className="text-slate-300">Run Machine Learning Inference Model:</p>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <span>Soil pH ({phVal}):</span>
                        <input type="range" min="4" max="9" step="0.1" value={phVal} onChange={(e) => setPhVal(Number(e.target.value))} className="w-full accent-purple-500 mt-1" />
                      </div>
                      <div>
                        <span>Rainfall Forecast ({rainfallVal}mm):</span>
                        <input type="range" min="50" max="300" value={rainfallVal} onChange={(e) => setRainfallVal(Number(e.target.value))} className="w-full accent-purple-500 mt-1" />
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                      <div>
                        <span className="text-slate-400 block text-[11px]">Recommended Crop:</span>
                        <span className="text-base font-bold text-emerald-400 font-mono">
                          {phVal > 6.8 ? 'Wheat & Sorghum (98% match)' : 'Rice & Sugarcane (95% match)'}
                        </span>
                      </div>
                      <span className="px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-400 text-[11px] font-mono border border-emerald-500/30">
                        Inference: 8ms
                      </span>
                    </div>
                  </div>
                )}

                {project.demoType === 'rockfall' && (
                  <div className="space-y-4 text-xs">
                    <div className="flex justify-between items-center">
                      <span>Simulate Micro-Seismic Frequency:</span>
                      <span className="font-mono font-bold text-cyan-400">{seismicFrequency} Hz</span>
                    </div>
                    <input
                      type="range"
                      min="20"
                      max="400"
                      value={seismicFrequency}
                      onChange={(e) => setSeismicFrequency(Number(e.target.value))}
                      className="w-full accent-cyan-500"
                    />

                    <div className={`p-3 rounded-xl border flex items-center gap-3 ${
                      seismicFrequency > 250 ? 'bg-red-950/40 border-red-500/50 text-red-300' : 'bg-slate-950 border-slate-800 text-slate-300'
                    }`}>
                      <Activity className={`w-5 h-5 ${seismicFrequency > 250 ? 'text-red-400 animate-pulse' : 'text-emerald-400'}`} />
                      <div>
                        <span className="font-bold block">
                          {seismicFrequency > 250 ? 'CRITICAL HAZARD: High Shear Stress Pattern Detected!' : 'NORMAL STABLE SLOPE'}
                        </span>
                        <span className="text-[11px] opacity-80">
                          {seismicFrequency > 250 ? 'Automated LoRa alert broadcast to mining perimeter.' : 'No seismic shear strain anomalies.'}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'architecture' && (
              <div className="space-y-4">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold">Architectural Highlights</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.architectureHighlights.map((item, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span className="text-xs text-slate-200 leading-relaxed">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
