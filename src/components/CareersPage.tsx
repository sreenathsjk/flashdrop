import React, { useState } from 'react';
import { Briefcase, MapPin, Clock, ArrowRight, CheckCircle2 } from 'lucide-react';

export const CareersPage: React.FC = () => {
  const [appliedRole, setAppliedRole] = useState<string | null>(null);

  const jobs = [
    {
      title: 'Senior Wedding Lead Photographer',
      type: 'Full-Time / Contract',
      location: 'Mumbai & Udaipur',
      desc: 'Lead high-profile destination weddings with tethered mirrorless rigs and direct guest engagement.'
    },
    {
      title: 'Real-Time Edge AI Engineer',
      type: 'Full-Time',
      location: 'Remote / Bengaluru',
      desc: 'Optimize custom PyTorch and ONNX face-recognition models running on mobile edge hardware.'
    },
    {
      title: 'Short-Form Reels Director',
      type: 'Contract',
      location: 'Delhi NCR',
      desc: 'Direct, shoot, and edit trending 60-second wedding and corporate event reels on-location.'
    }
  ];

  return (
    <section className="pt-32 pb-24 min-h-screen bg-[#0b0c10] text-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-mono-tech uppercase tracking-widest">
            <Briefcase className="w-3.5 h-3.5 text-cyan-400" />
            <span>Join The Revolution</span>
          </div>
          <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight">
            Build the Future of{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-fuchsia-400 bg-clip-text text-transparent">
              Instant Photography
            </span>
          </h1>
          <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
            We are looking for world-class creators, engineers, and event producers passionate about zero-latency client satisfaction.
          </p>
        </div>

        <div className="space-y-6">
          {jobs.map((job, idx) => (
            <div key={idx} className="glass-card rounded-3xl p-6 sm:p-8 border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="space-y-2">
                <div className="flex items-center gap-3 text-xs font-mono-tech text-cyan-400">
                  <span>{job.type}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {job.location}</span>
                </div>
                <h3 className="font-display text-xl font-bold text-white">{job.title}</h3>
                <p className="text-xs text-neutral-400 max-w-xl">{job.desc}</p>
              </div>

              <button
                onClick={() => setAppliedRole(job.title)}
                className="px-6 py-3 rounded-xl bg-cyan-500 text-white font-bold text-xs shrink-0 cursor-pointer"
              >
                {appliedRole === job.title ? 'Applied ✓' : 'Apply Position'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
