import React, { useState } from 'react';
import { Award, ExternalLink, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';
import { CERTIFICATIONS } from '../constants/portfolioData';
import { soundFx } from '../utils/audio';

export const Certifications: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<typeof CERTIFICATIONS[0] | null>(null);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Header */}
      <div className="space-y-3 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-blue-500/10 text-blue-400 text-xs font-mono">
          <Award className="w-3.5 h-3.5" />
          <span>Verified Credentials</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Certifications & Accreditation
        </h1>
        <p className="text-sm text-slate-300">
          Industry verified certifications across Amazon Web Services cloud architecture, Meta front-end development, and computer systems.
        </p>
      </div>

      {/* Certificate Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {CERTIFICATIONS.map((cert) => (
          <div
            key={cert.id}
            onClick={() => {
              soundFx.playPop();
              setSelectedCert(cert);
            }}
            className="glass-card p-6 rounded-2xl border border-slate-800/80 hover:border-blue-500/40 cursor-pointer space-y-4 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-tr ${cert.badgeColor} flex items-center justify-center text-white shadow-lg`}>
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-mono text-slate-400">{cert.issueDate}</span>
              </div>

              <div>
                <h3 className="text-base font-bold text-white leading-snug">{cert.title}</h3>
                <p className="text-xs text-blue-400 font-semibold mt-0.5">{cert.issuingOrganization}</p>
              </div>

              <div className="text-[11px] text-slate-400 font-mono">
                Credential ID: <span className="text-slate-200 font-semibold">{cert.credentialId}</span>
              </div>

              <div className="pt-2">
                <span className="text-[10px] text-slate-500 uppercase font-mono font-bold block mb-1">Skills Verified:</span>
                <div className="flex flex-wrap gap-1">
                  {cert.skillsCovered.map((s) => (
                    <span key={s} className="px-2 py-0.5 rounded bg-slate-900 text-[10px] text-slate-300 border border-slate-800">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-blue-400 font-semibold">
              <span>Verify Credential</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </div>
          </div>
        ))}
      </div>

      {/* Selected Certificate Modal */}
      {selectedCert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-lg bg-[#0a0f1d] border border-slate-800 rounded-2xl p-6 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${selectedCert.badgeColor} flex items-center justify-center text-white`}>
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">{selectedCert.title}</h3>
                  <p className="text-xs text-blue-400 font-semibold">{selectedCert.issuingOrganization}</p>
                </div>
              </div>

              <button onClick={() => setSelectedCert(null)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2 text-xs font-mono">
              <div className="flex justify-between">
                <span className="text-slate-400">Credential ID:</span>
                <span className="text-emerald-400 font-bold">{selectedCert.credentialId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Issue Date:</span>
                <span className="text-white">{selectedCert.issueDate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Verification Status:</span>
                <span className="text-blue-400 font-bold">100% Cryptographically Verified</span>
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-mono text-slate-400 font-bold uppercase block">Skills Included:</span>
              <div className="flex flex-wrap gap-1.5">
                {selectedCert.skillsCovered.map((s) => (
                  <span key={s} className="px-2.5 py-1 rounded bg-slate-800 text-xs font-mono text-slate-200">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={selectedCert.credentialUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold text-xs flex items-center justify-center gap-1.5"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Open Issuer Verification Portal</span>
              </a>
              <button
                onClick={() => setSelectedCert(null)}
                className="px-4 py-2.5 bg-slate-800 text-slate-300 hover:text-white rounded-xl text-xs font-semibold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
