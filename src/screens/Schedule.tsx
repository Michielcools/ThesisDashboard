import { useState } from 'react';
import { Calendar, Edit3, Trash2, CheckCircle2, Clock, Rocket, Search, Bell, HelpCircle, BookOpen, Save, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ALL_CHAPTERS } from '../constants';

export default function Schedule({ 
  onChapterSelect, 
  deadlines, 
  setDeadlines 
}: { 
  onChapterSelect?: (id: number) => void;
  deadlines: Record<number, string>;
  setDeadlines: (dates: Record<number, string>) => void;
}) {
  const [isModifying, setIsModifying] = useState(false);
  const [tempDates, setTempDates] = useState(deadlines);

  const handleSave = () => {
    setDeadlines(tempDates);
    setIsModifying(false);
  };

  const getReleaseDate = (deadline: string) => {
    if (!deadline || deadline === 'TBD') return '';
    try {
      const [day, month, year] = deadline.split('-').map(Number);
      const date = new Date(year, month - 1, day);
      date.setDate(date.getDate() - 14);
      return `${String(date.getDate()).padStart(2, '0')}-${String(date.getMonth() + 1).padStart(2, '0')}-${date.getFullYear()}`;
    } catch (e) {
      return 'TBD';
    }
  };

  const scheduleItems = ALL_CHAPTERS.map(ch => ({
    ...ch,
    date: deadlines[ch.id] || 'TBD',
    type: ch.status === 'completed' ? 'Practical Workshop' : 
          ch.status === 'in-progress' ? 'Cognitive Systems' : 'Upcoming Module'
  }));

  if (isModifying) {
    return (
      <div className="max-w-[1000px] mx-auto w-full">
        <div className="mb-12 flex justify-between items-center">
          <div>
            <h3 className="font-headline text-4xl font-extrabold text-on-surface leading-tight">Modify Deadlines</h3>
            <p className="text-on-surface-variant font-medium mt-2">Adjust curriculum milestones and semester deadlines.</p>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={() => setIsModifying(false)}
              className="flex items-center gap-2 bg-surface-container text-on-surface px-8 py-4 rounded-full font-headline font-bold hover:bg-surface-container-high transition-all"
            >
              <X size={20} />
              Cancel
            </button>
            <button 
              onClick={handleSave}
              className="flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-headline font-bold shadow-xl shadow-primary/20 hover:scale-[0.98] transition-all"
            >
              <Save size={20} />
              Save Changes
            </button>
          </div>
        </div>

        <div className="bg-surface-container-lowest rounded-[2rem] border border-outline-variant/10 overflow-hidden shadow-sm">
          <div className="grid grid-cols-1 divide-y divide-outline-variant/10">
            {ALL_CHAPTERS.map((ch) => (
              <div key={ch.id} className="p-6 flex items-center justify-between hover:bg-surface-half transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center font-bold text-primary">
                    {ch.id}
                  </div>
                  <div>
                    <h4 className="font-bold text-on-surface">{ch.title}</h4>
                    <p className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">{ch.status}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 bg-surface px-4 py-2 rounded-xl border border-outline-variant/20 focus-within:border-primary transition-colors">
                  <Calendar size={16} className="text-on-surface-variant" />
                  <input 
                    type="text" 
                    value={tempDates[ch.id] || ''}
                    onChange={(e) => setTempDates({ ...tempDates, [ch.id]: e.target.value })}
                    className="bg-transparent border-none focus:ring-0 text-sm w-32 font-mono font-medium text-on-surface"
                    placeholder="DD-MM-YYYY"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1440px] mx-auto w-full">
      {/* Page Header */}
      <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <nav className="flex text-[10px] font-bold text-on-surface-variant tracking-widest uppercase mb-2">
            <span>Courses</span>
            <span className="mx-2">/</span>
            <span className="text-primary">Course Schedule</span>
          </nav>
          <h3 className="font-headline text-4xl font-extrabold text-on-surface leading-tight">Course Schedule</h3>
          <p className="text-on-surface-variant max-w-lg font-medium">Manage your course curriculum milestones and semester deadlines within the Digital Atelier ecosystem.</p>
        </div>
        <button 
          onClick={() => {
            setTempDates(deadlines);
            setIsModifying(true);
          }}
          className="flex items-center gap-2 bg-primary-container text-white px-8 py-4 rounded-full font-headline font-bold shadow-xl shadow-primary/10 hover:scale-[0.98] transition-all"
        >
          <Edit3 size={20} />
          Modify Deadlines
        </button>
      </div>

      <div className="max-w-[1000px] mx-auto">
        <div className="relative space-y-8 pl-16">
          {/* Vertical Spine Line */}
          <div className="absolute left-[27px] top-4 bottom-4 w-0.5 bg-surface-container-highest" />

          {scheduleItems.map((item) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: item.id * 0.1 }}
              className="relative group"
            >
              {/* Icon Node */}
              <div className={`absolute -left-16 top-1 w-14 h-14 rounded-full flex items-center justify-center ring-8 ring-surface z-10 ${
                item.status === 'completed' ? 'bg-surface-container-lowest border-4 border-primary' :
                item.status === 'in-progress' ? 'bg-primary-container' : 'bg-surface-container border-4 border-outline-variant'
              }`}>
                {item.status === 'completed' ? <CheckCircle2 size={24} className="text-primary" /> :
                 item.status === 'in-progress' ? <Clock size={24} className="text-white" /> :
                 <Rocket size={24} className="text-on-surface-variant" />}
              </div>

              {/* Card */}
              <div 
                onClick={() => item.status !== 'locked' && onChapterSelect?.(item.id)}
                className={`p-8 rounded-3xl transition-all duration-300 group/card ${
                item.status === 'in-progress' ? 'bg-surface-container-lowest ring-2 ring-primary/10 shadow-lg' : 
                item.status === 'locked' ? 'bg-surface-container-low opacity-60 cursor-not-allowed' :
                'bg-surface-container-lowest hover:bg-surface-container-low cursor-pointer'
              }`}>
                <div className="flex justify-between items-start mb-2">
                  <h4 className={`font-headline text-xl font-bold text-on-surface line-clamp-3 ${item.status !== 'locked' ? 'group-hover/card:underline decoration-primary/30 underline-offset-4' : ''}`}>{item.title}</h4>
                  <span className={`text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider ${
                    item.status === 'completed' ? 'bg-primary/10 text-primary' :
                    item.status === 'in-progress' ? 'bg-secondary/10 text-secondary' : 
                    item.status === 'locked' ? 'bg-outline-variant/20 text-on-surface-variant' :
                    'bg-surface-container text-on-surface-variant'
                  }`}>
                    {item.status === 'completed' ? 'Completed' : 
                     item.status === 'in-progress' ? 'In Progress' : 
                     item.status === 'locked' ? 'Scheduled Release' : 'Not Started'}
                  </span>
                </div>
                
                <div className="flex flex-col gap-1 text-on-surface-variant text-xs mb-4 font-medium">
                  <div className="flex items-center gap-2">
                    <Calendar size={14} className={item.status === 'in-progress' ? 'text-primary' : ''} />
                    <span className={item.status === 'in-progress' ? 'text-primary font-bold' : ''}>Deadline: {item.date}</span>
                  </div>
                  {item.status === 'locked' && (
                    <p className="text-[10px] text-on-surface-variant/70 font-bold ml-5">
                      Released on: {getReleaseDate(item.date)}
                    </p>
                  )}
                </div>

                {item.description && (
                  <p className="text-sm text-on-surface-variant mb-6 leading-relaxed font-medium">{item.description}</p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
