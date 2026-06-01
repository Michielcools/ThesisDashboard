import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Target, Users, BookOpen, ArrowRight, Sparkles } from 'lucide-react';

interface SetupModalProps {
  onComplete: (settings: { comparePeers: boolean; targetGrade: string }) => void;
}

export default function SetupModal({ onComplete }: SetupModalProps) {
  const [step, setStep] = useState(1);
  const [comparePeers, setComparePeers] = useState<boolean | null>(null);
  const [targetGrade, setTargetGrade] = useState<string | null>(null);

  const handleNext = () => {
    if (step === 1 && comparePeers !== null) {
      setStep(2);
    } else if (step === 2 && targetGrade !== null) {
      onComplete({ comparePeers, targetGrade });
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 sm:p-12">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-surface/80 backdrop-blur-3xl"
      />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="relative w-full max-w-2xl bg-surface-container-lowest rounded-[3rem] p-12 shadow-2xl border border-outline-variant/20 overflow-hidden"
      >
        {/* Background Accent */}
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-secondary/5 rounded-full blur-3xl" />

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
              <Sparkles size={20} />
            </div>
            <div className="flex-1 h-1 bg-surface-container rounded-full overflow-hidden">
              <motion.div 
                animate={{ width: step === 1 ? '50%' : '100%' }}
                className="h-full bg-primary"
              />
            </div>
          </div>

          <AnimatePresence mode="wait">
            {step === 1 ? (
              <motion.div 
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div>
                  <h2 className="font-headline text-4xl font-extrabold text-on-surface tracking-tight mb-4">Choose your perspective</h2>
                  <p className="text-on-surface-variant font-medium">How would you like to visualize your curriculum trajectory?</p>
                  <p className="text-[10px] text-on-surface-variant/60 font-bold uppercase tracking-wider mt-2">Effect: This determines whether your dashboard compares you to others or focuses on personal growth.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <button 
                    onClick={() => setComparePeers(true)}
                    className={`p-8 rounded-3xl border-2 text-left transition-all group ${
                      comparePeers === true ? 'border-primary bg-primary/5' : 'border-outline-variant/10 hover:border-primary/30 bg-surface-container-low'
                    }`}
                  >
                    <div className={`w-12 h-12 rounded-2xl mb-6 flex items-center justify-center transition-colors ${
                      comparePeers === true ? 'bg-primary text-white' : 'bg-surface-container-highest text-on-surface-variant group-hover:bg-primary/10 group-hover:text-primary'
                    }`}>
                      <Users size={24} />
                    </div>
                    <h3 className="font-bold text-lg text-on-surface mb-2">Peer Comparison</h3>
                    <p className="text-xs text-on-surface-variant leading-relaxed">Compare your progress with historical student data to stay contextually aware.</p>
                  </button>

                  <button 
                    onClick={() => setComparePeers(false)}
                    className={`p-8 rounded-3xl border-2 text-left transition-all group ${
                      comparePeers === false ? 'border-primary bg-primary/5' : 'border-outline-variant/10 hover:border-primary/30 bg-surface-container-low'
                    }`}
                  >
                    <div className={`w-12 h-12 rounded-2xl mb-6 flex items-center justify-center transition-colors ${
                      comparePeers === false ? 'bg-primary text-white' : 'bg-surface-container-highest text-on-surface-variant group-hover:bg-primary/10 group-hover:text-primary'
                    }`}>
                      <BookOpen size={24} />
                    </div>
                    <h3 className="font-bold text-lg text-on-surface mb-2">Personal Mastery</h3>
                    <p className="text-xs text-on-surface-variant leading-relaxed">Keep the focus exclusively on your own milestones and knowledge retention.</p>
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div 
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div>
                  <h2 className="font-headline text-4xl font-extrabold text-on-surface tracking-tight mb-4">Set your objective</h2>
                  <p className="text-on-surface-variant font-medium">What is your academic target for this semester?</p>
                  <p className="text-[10px] text-on-surface-variant/60 font-bold uppercase tracking-wider mt-2">Effect: This sets the colored grading thresholds (Red/Orange/Green) in your detailed chapter breakdown.</p>
                </div>

                <div className="space-y-4">
                  {[
                    { id: 'passing', label: 'Passing Grade (10-13)', range: 'Grade 10 — 13', desc: 'Secure the core knowledge required for accreditation.' },
                    { id: 'higher', label: 'Higher Grade (14-16)', range: 'Grade 14 — 16', desc: 'Demonstrate deep analytical understanding of the materials.' },
                    { id: 'excellence', label: 'Very High Grade (16+)', range: 'Grade 16+', desc: 'Master the curriculum at the highest institutional level.' }
                  ].map((option) => (
                    <button 
                      key={option.id}
                      onClick={() => setTargetGrade(option.id)}
                      className={`w-full p-6 p-x-8 rounded-3xl border-2 text-left transition-all flex items-center gap-6 group ${
                        targetGrade === option.id ? 'border-primary bg-primary/5' : 'border-outline-variant/10 hover:border-primary/30 bg-surface-container-low'
                      }`}
                    >
                      <div className={`w-14 h-14 rounded-2xl shrink-0 flex items-center justify-center transition-colors ${
                        targetGrade === option.id ? 'bg-primary text-white' : 'bg-surface-container-highest text-on-surface-variant group-hover:bg-primary/10 group-hover:text-primary'
                      }`}>
                        <Target size={28} />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-center mb-1">
                          <h3 className="font-bold text-lg text-on-surface">{option.label}</h3>
                          <span className={`text-[10px] font-black px-2 py-0.5 rounded-full uppercase ${
                            targetGrade === option.id ? 'bg-primary/20 text-primary' : 'bg-surface-container-highest text-on-surface-variant'
                          }`}>{option.range}</span>
                        </div>
                        <p className="text-xs text-on-surface-variant leading-relaxed">{option.desc}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-12 flex justify-between items-center">
            {step === 2 && (
              <button 
                onClick={() => setStep(1)}
                className="text-on-surface-variant font-bold hover:text-on-surface transition-colors"
              >
                Back
              </button>
            )}
            <div className={step === 1 ? 'ml-auto' : ''} />
            <button 
              disabled={step === 1 ? comparePeers === null : targetGrade === null}
              onClick={handleNext}
              className="flex items-center gap-3 bg-primary text-white px-10 py-5 rounded-full font-headline font-black shadow-2xl shadow-primary/30 hover:scale-[0.98] disabled:opacity-30 disabled:scale-100 transition-all"
            >
              {step === 2 ? 'Initialize Atelier' : 'Next Question'}
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
