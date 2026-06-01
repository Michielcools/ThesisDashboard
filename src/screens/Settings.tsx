import React from 'react';
import { motion } from 'motion/react';
import { Target, Users, BookOpen, ChevronRight, Check } from 'lucide-react';
import { UserSettings } from '../types';

interface SettingsProps {
  userSettings: UserSettings;
  setUserSettings: React.Dispatch<React.SetStateAction<UserSettings>>;
}

export default function Settings({ userSettings, setUserSettings }: SettingsProps) {
  const perspectives = [
    { id: 'mastery', label: 'Mastery-Oriented', desc: 'Personal growth and knowledge acquisition focus.', icon: BookOpen, compare: false },
    { id: 'performance', label: 'Performance-Oriented', desc: 'Peer comparison and relative standing focus.', icon: Users, compare: true }
  ];

  const objectives = [
    { id: 'passing', label: 'Passing Grade (10-13)', range: 'Grade 10 — 13', desc: 'Secure the core knowledge required for accreditation.' },
    { id: 'higher', label: 'Higher Grade (14-16)', range: 'Grade 14 — 16', desc: 'Demonstrate deep analytical understanding of the materials.' },
    { id: 'excellence', label: 'Very High Grade (16+)', range: 'Grade 16+', desc: 'Master the curriculum at the highest institutional level.' }
  ];

  return (
    <div className="max-w-4xl mx-auto py-8">
      <header className="mb-12">
        <h2 className="font-headline text-4xl font-extrabold text-on-surface tracking-tight mb-2">Configure Experience</h2>
        <p className="text-on-surface-variant font-medium">Fine-tune how your curriculum and performance are visualized.</p>
      </header>

      <div className="space-y-12">
        {/* Perspective Section */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Users size={20} className="text-primary" />
            </div>
            <h3 className="font-headline text-xl font-bold text-on-surface">Academic Perspective</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {perspectives.map((p) => (
              <button
                key={p.id}
                onClick={() => setUserSettings(prev => ({ ...prev, comparePeers: p.compare }))}
                className={`p-6 rounded-2xl border-2 transition-all text-left flex flex-col gap-4 ${
                  userSettings.comparePeers === p.compare
                    ? 'border-primary bg-primary/5'
                    : 'border-outline-variant/20 hover:border-primary/30 bg-surface-container-low'
                }`}
              >
                <div className={`p-3 rounded-xl w-fit ${userSettings.comparePeers === p.compare ? 'bg-primary text-on-primary' : 'bg-surface-container-highest text-on-surface'}`}>
                  <p.icon size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-on-surface mb-1 flex items-center gap-2">
                    {p.label}
                    {userSettings.comparePeers === p.compare && <Check size={16} className="text-primary" />}
                  </h4>
                  <p className="text-xs text-on-surface-variant font-medium leading-relaxed">{p.desc}</p>
                </div>
              </button>
            ))}
          </div>
          <p className="text-[10px] text-on-surface-variant/60 font-bold uppercase tracking-wider mt-4">
            Effect: This determines whether your dashboard compares you to others or focuses on personal growth.
          </p>
        </section>

        {/* Objective Section */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-secondary/10 rounded-lg">
              <Target size={20} className="text-secondary" />
            </div>
            <h3 className="font-headline text-xl font-bold text-on-surface">Target Grade</h3>
          </div>
          <div className="space-y-3">
            {objectives.map((obj) => (
              <button
                key={obj.id}
                onClick={() => setUserSettings(prev => ({ ...prev, targetGrade: obj.id }))}
                className={`w-full p-5 rounded-2xl border-2 transition-all flex items-center gap-4 ${
                  userSettings.targetGrade === obj.id
                    ? 'border-secondary bg-secondary/5'
                    : 'border-outline-variant/20 hover:border-secondary/30 bg-surface-container-low'
                }`}
              >
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 ${
                  userSettings.targetGrade === obj.id ? 'border-secondary bg-secondary' : 'border-outline-variant'
                }`}>
                  {userSettings.targetGrade === obj.id && <Check size={14} className="text-white" />}
                </div>
                <div className="flex-1 text-left">
                  <div className="flex items-center justify-between mb-0.5">
                    <h4 className="font-bold text-on-surface">{obj.label}</h4>
                    <span className="text-[10px] font-black font-mono px-2 py-0.5 bg-surface-container-highest rounded text-on-surface-variant">
                      {obj.range}
                    </span>
                  </div>
                  <p className="text-xs text-on-surface-variant font-medium">{obj.desc}</p>
                </div>
              </button>
            ))}
          </div>
          <p className="text-[10px] text-on-surface-variant/60 font-bold uppercase tracking-wider mt-4">
            Effect: This sets the colored grading thresholds (Red/Orange/Green) in your detailed chapter breakdown.
          </p>
        </section>

        <section className="p-8 rounded-3xl bg-surface-container-high border border-outline-variant/10">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-primary/10 rounded-2xl">
              <Check size={24} className="text-primary" />
            </div>
            <div>
              <h4 className="font-bold text-on-surface mb-2 text-lg">System Ready</h4>
              <p className="text-sm text-on-surface-variant font-medium leading-relaxed">
                Your settings are automatically synced. Navigate back to your Dashboard or Detailed breakdown to see the changes reflected in your visualization metrics.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
