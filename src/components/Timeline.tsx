import { Check, Circle, Lock } from 'lucide-react';
import { Chapter } from '../types';

interface TimelineProps {
  chapters: Chapter[];
  activeChapterId?: number;
  onChapterSelect?: (id: number) => void;
  deadlines?: Record<number, string>;
}

function getReleaseDate(deadline: string) {
  if (!deadline || deadline === 'TBD') return '';
  try {
    const [day, month, year] = deadline.split('-').map(Number);
    const date = new Date(year, month - 1, day);
    date.setDate(date.getDate() - 14);
    return `${String(date.getDate()).padStart(2, '0')}-${String(date.getMonth() + 1).padStart(2, '0')}-${date.getFullYear()}`;
  } catch (e) {
    return 'TBD';
  }
}

export default function Timeline({ chapters, activeChapterId, onChapterSelect, deadlines }: TimelineProps) {
  return (
    <div className="relative h-[600px] overflow-y-auto pr-4 scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent hover:scrollbar-thumb-primary/40 transition-colors">
      <div className="relative pl-4">
        {/* The Spine Line */}
        <div className="absolute left-[15px] top-4 bottom-4 w-0.5 bg-surface-container-highest" />

        <div className="space-y-12 pb-8">
          {chapters.map((chapter) => (
            <button 
              key={chapter.id} 
              onClick={() => chapter.status !== 'locked' && onChapterSelect?.(chapter.id)}
              className={`relative flex items-start gap-6 group text-left w-full rounded-xl p-2 -ml-2 transition-colors ${
                chapter.status === 'locked' 
                  ? 'opacity-50 cursor-not-allowed' 
                  : 'hover:bg-surface-container-low/30 cursor-pointer'
              }`}
            >
              {/* Node */}
            <div className="relative z-10 shrink-0">
              {chapter.status === 'completed' ? (
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white ring-4 ring-surface shadow-sm">
                  <Check size={16} strokeWidth={3} />
                </div>
              ) : chapter.status === 'in-progress' ? (
                <div className="w-8 h-8 rounded-full bg-surface-container-lowest flex items-center justify-center ring-4 ring-surface overflow-hidden shadow-sm">
                  <div 
                    className="absolute inset-0" 
                    style={{ 
                      background: `conic-gradient(var(--color-primary) ${chapter.progress || 0}%, var(--color-surface-container-highest) 0%)` 
                    }} 
                  />
                  <div className="absolute inset-[3px] bg-white rounded-full flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary/40 animate-pulse" />
                  </div>
                </div>
              ) : chapter.status === 'locked' ? (
                <div className="w-8 h-8 rounded-full border-2 border-outline-variant bg-surface-container-low flex items-center justify-center ring-4 ring-surface">
                  <Lock size={12} className="text-on-surface-variant" />
                </div>
              ) : (
                <div className="w-8 h-8 rounded-full border-2 border-outline-variant bg-surface flex items-center justify-center ring-4 ring-surface">
                  <div className="w-2 h-2 rounded-full bg-outline-variant" />
                </div>
              )}
            </div>

            {/* Content */}
            <div className={`${activeChapterId === chapter.id ? 'bg-surface-container-low p-4 rounded-2xl -m-4 ml-0' : ''}`}>
              <p className={`text-[10px] font-bold tracking-widest uppercase mb-1 ${
                chapter.status === 'completed' ? 'text-primary' : 
                chapter.status === 'in-progress' ? 'text-secondary' : 
                chapter.status === 'locked' ? 'text-on-surface-variant/70' : 'text-on-surface-variant'
              }`}>
                {chapter.status === 'completed' ? 'Completed' : 
                 chapter.status === 'in-progress' ? 'In Progress' : 
                 chapter.status === 'locked' ? 'Scheduled Release' : 'Not Started'}
              </p>
              <h4 className={`font-headline font-bold text-sm line-clamp-3 group-hover:underline decoration-primary/30 underline-offset-4 ${
                chapter.status === 'upcoming' || chapter.status === 'locked' ? 'text-on-surface-variant' : 'text-on-surface'
              }`}>
                {chapter.title}
              </h4>
              {chapter.status === 'locked' && deadlines && deadlines[chapter.id] && (
                <p className="text-[10px] text-on-surface-variant/60 font-bold mt-1">
                  Released on: {getReleaseDate(deadlines[chapter.id])}
                </p>
              )}
            </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
