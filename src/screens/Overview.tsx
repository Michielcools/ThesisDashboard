import { ArrowRight, Rocket, BookOpen, Eye } from 'lucide-react';
import { motion } from 'motion/react';
import Timeline from '../components/Timeline';
import { ALL_CHAPTERS } from '../constants';

export default function Overview({ 
  onChapterSelect, 
  deadlines, 
  userSettings 
}: { 
  onChapterSelect: (id: number) => void; 
  deadlines: Record<number, string>;
  userSettings: { comparePeers: boolean; targetGrade: string };
}) {
  return (
    <div className="grid grid-cols-12 gap-12">
      {/* Left Column: Course Timeline */}
      <section className="col-span-5 lg:col-span-4">
        <h3 className="font-headline text-lg font-extrabold mb-8 text-on-surface tracking-tight">Curriculum Path</h3>
        <Timeline chapters={ALL_CHAPTERS} onChapterSelect={onChapterSelect} deadlines={deadlines} />
      </section>

      {/* Right Column: Main Content Area */}
      <section className="col-span-7 lg:col-span-8">
        <div className="mb-10 flex justify-between items-end">
          <div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-headline text-4xl font-black text-on-surface tracking-tight mb-2"
            >
              Welcome back, Scholar.
            </motion.h1>
            {userSettings.comparePeers && (
              <p className="text-on-surface-variant font-medium">
                Your progress is currently trending significantly higher than the previous cohort average.
              </p>
            )}
          </div>
          <div className="text-right">
          </div>
        </div>

        <div className="space-y-6">
          {/* Primary Recommendation Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="bg-primary text-on-primary p-10 rounded-[2rem] shadow-2xl border border-primary/20 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform duration-500">
              <BookOpen size={160} />
            </div>
            <div className="relative z-10 flex flex-col items-start">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary-container text-white/90 rounded-full text-[10px] font-bold uppercase tracking-wider mb-6 border border-white/10">
                <Rocket size={12} />
                Next Critical Step
              </div>
              <h2 className="font-headline text-4xl font-black text-white mb-4 leading-tight max-w-xl">
                Continue Chapter 4: EDG
              </h2>
              <p className="text-white/70 text-lg leading-relaxed mb-8 max-w-2xl">
                Master the fundamental building blocks of MERODE by developing your Existence Dependency Graphs.
              </p>
              <button 
                onClick={() => onChapterSelect(4)}
                className="inline-flex items-center gap-3 bg-white text-primary px-10 py-5 rounded-full font-extrabold text-lg hover:bg-surface-container transition-all group shadow-xl active:scale-95"
              >
                Resume Chapter
                <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>

          {/* Secondary Recommendation Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-surface-container-lowest p-8 rounded-2xl border border-outline-variant/30 flex flex-col md:flex-row items-center justify-between gap-6 hover:shadow-md transition-shadow"
          >
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-surface-container-low rounded-2xl flex items-center justify-center text-primary">
                  <Eye size={32} />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1">Up Next</p>
                  <h3 className="font-headline text-xl font-bold text-on-surface">Start Chapter 5: OET</h3>
                </div>
              </div>
            <button 
              onClick={() => onChapterSelect(5)}
              className="px-8 py-3 border-2 border-primary text-primary rounded-full font-bold hover:bg-primary/5 transition-all active:scale-95"
            >
              Explore Module
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
