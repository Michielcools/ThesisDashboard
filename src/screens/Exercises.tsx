import { useState } from 'react';
import { BookOpen, ArrowRight, Lock, CheckCircle2, Clock, ChevronDown, ChevronUp, ClipboardList, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { EXERCISE_SESSIONS } from '../constants';
import { ExerciseSession } from '../types';

function PreparationItem({ prep, showGrades }: { prep: any; showGrades: boolean; key?: any }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const isCompleted = prep.status === 'completed';

  return (
    <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/10 overflow-hidden">
      <div 
        className={`p-4 flex justify-between items-center transition-colors ${isCompleted && !prep.status.includes('locked') ? 'cursor-pointer hover:bg-surface-container-low' : ''}`}
        onClick={(e) => {
          e.stopPropagation();
          if (isCompleted && prep.questionGrades) setIsExpanded(!isExpanded);
        }}
      >
        <div className="flex-1">
          <h5 className="text-xs font-bold text-on-surface">{prep.title}</h5>
          <div className="flex items-center gap-2 mt-0.5">
            <p className="text-[9px] text-on-surface-variant font-bold uppercase tracking-tighter">{prep.metadata}</p>
            {showGrades && prep.peerAverage !== undefined && (
              <>
                <span className="w-0.5 h-0.5 rounded-full bg-outline-variant/30" />
                <p className="text-[9px] text-primary font-bold uppercase tracking-widest">Avg: {prep.peerAverage}%</p>
              </>
            )}
          </div>
        </div>
        <div className="flex items-center gap-3">
          {isCompleted && prep.score !== undefined ? (
            <span className="text-xs font-black text-primary bg-primary/5 px-2 py-1 rounded-lg">{prep.score}%</span>
          ) : (
            <span className="text-[9px] font-black text-on-surface-variant/40 uppercase tracking-widest border border-outline-variant/20 px-2 py-1 rounded-lg">
              {prep.status === 'locked' ? 'Locked' : 'Available'}
            </span>
          )}
          {isCompleted && prep.questionGrades && (
            isExpanded ? <ChevronUp size={14} className="text-on-surface-variant/40" /> : <ChevronDown size={14} className="text-on-surface-variant/40" />
          )}
        </div>
      </div>
      
      <AnimatePresence>
        {isExpanded && prep.questionGrades && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="px-4 pb-4 bg-surface-container-low/30"
          >
            <div className="pt-2 grid grid-cols-3 sm:grid-cols-5 gap-2">
              {prep.questionGrades.map((q: any) => (
                <div key={q.questionNumber} className="bg-surface-container-lowest p-2 rounded-lg border border-outline-variant/5 flex flex-col items-center">
                  <span className="text-[8px] font-bold text-on-surface-variant uppercase mb-1">Q{q.questionNumber}</span>
                  <span className="text-[10px] font-black text-on-surface">{q.score}%</span>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ExerciseDetail({ session, userSettings }: { session: ExerciseSession; userSettings: { comparePeers: boolean } }) {
  if (session.status === 'locked') return null;
  
  return (
    <motion.div 
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: 'auto', opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      className="bg-surface-container-low border-t border-outline-variant/10 px-6 py-4 space-y-6"
    >
      {/* Preparations SECTION */}
      {session.preparations && session.preparations.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <ClipboardList size={14} className="text-primary" />
            <span className="text-[10px] font-black text-primary uppercase tracking-widest">Preparation Tasks</span>
          </div>
          {session.preparations.map((prep, idx) => (
            <PreparationItem key={idx} prep={prep} showGrades={userSettings.comparePeers} />
          ))}
        </div>
      )}

      {/* Main Stats SECTION */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Sparkles size={14} className="text-secondary" />
          <span className="text-[10px] font-black text-secondary uppercase tracking-widest">Session Performance</span>
        </div>
        
        {session.status === 'completed' && session.questionGrades ? (
          <div className="space-y-4">
            <div className="flex gap-3">
              <div className="flex-1 flex justify-between items-center bg-surface-container-lowest p-3 rounded-xl border border-outline-variant/10">
                <span className="text-xs font-bold text-on-surface-variant uppercase">Overall Score</span>
                <span className="text-sm font-black text-primary">{session.score}%</span>
              </div>
              {userSettings.comparePeers && session.peerAverage !== undefined && (
                <div className="flex-1 flex justify-between items-center bg-primary/5 p-3 rounded-xl border border-primary/10">
                  <span className="text-xs font-bold text-primary opacity-70 uppercase">Peer Average</span>
                  <span className="text-sm font-black text-primary">{session.peerAverage}%</span>
                </div>
              )}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {session.questionGrades.map((q) => (
                <div key={q.questionNumber} className="bg-surface-container-lowest p-3 rounded-xl border border-outline-variant/10 flex justify-between items-center">
                  <span className="text-[10px] font-bold text-on-surface-variant uppercase">Q{q.questionNumber}</span>
                  <span className="text-xs font-black text-on-surface">{q.score}%</span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-3 text-on-surface-variant/60 py-2 bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/10 border-dashed">
            <Clock size={16} />
            <p className="text-xs font-medium">Main session data becomes available once you participate and submit your deliverables.</p>
          </div>
        )}
      </div>
    </motion.div>
  );
}

function ExerciseItem({ session, isExpanded, onToggle, userSettings }: { session: ExerciseSession; isExpanded: boolean; onToggle: () => void; userSettings: { comparePeers: boolean }; key?: any }) {
  const isLocked = session.status === 'locked';
  
  return (
    <div 
      className={`border border-outline-variant/20 rounded-2xl transition-all overflow-hidden bg-surface-container-lowest ${isLocked ? 'opacity-60' : ''}`}
    >
      <div 
        className={`p-6 flex items-center gap-6 transition-colors ${isLocked ? 'cursor-not-allowed' : 'cursor-pointer hover:bg-surface-container-low/30'}`}
        onClick={() => !isLocked && onToggle()}
      >
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
          isLocked ? 'bg-surface-container text-on-surface-variant/40' : 
          session.status === 'completed' ? 'bg-primary/10 text-primary' : 'bg-secondary/10 text-secondary'
        }`}>
          {isLocked ? <Lock size={20} /> : <BookOpen size={24} />}
        </div>
        <div className="flex-1">
          <div className="flex justify-between items-center">
            <div>
              <h4 className="font-bold text-on-surface text-base">{session.title}</h4>
              <p className="text-[10px] text-on-surface-variant font-medium opacity-70 mb-1">{session.chapterTitle}</p>
              <div className="flex items-center gap-2 mt-0.5">
                <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest">
                  {isLocked ? 'Locked' : session.status === 'completed' ? 'Completed' : 'Not Started'}
                </p>
                {session.metadata && (
                  <>
                    <span className="w-1 h-1 rounded-full bg-outline-variant/30" />
                    <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest opacity-60">
                      {session.metadata}
                    </p>
                  </>
                )}
                {userSettings.comparePeers && !isLocked && session.peerAverage !== undefined && (
                   <>
                   <span className="w-1 h-1 rounded-full bg-outline-variant/30" />
                   <p className="text-[10px] text-primary font-bold uppercase tracking-widest">
                     Avg: {session.peerAverage}%
                   </p>
                 </>
                )}
              </div>
            </div>
            <div className="flex items-center gap-4">
              {!isLocked && session.score !== undefined && (
                <span className="text-sm font-black px-3 py-1 bg-primary/10 text-primary rounded-full">
                  {session.score}%
                </span>
              )}
              {!isLocked && (isExpanded ? <ChevronUp size={20} className="text-on-surface-variant/40" /> : <ChevronDown size={20} className="text-on-surface-variant/40" />)}
            </div>
          </div>
        </div>
      </div>
      
      <AnimatePresence>
        {isExpanded && <ExerciseDetail session={session} userSettings={userSettings} />}
      </AnimatePresence>
    </div>
  );
}

export default function Exercises({ userSettings }: { userSettings: { comparePeers: boolean } }) {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  return (
    <div className="max-w-4xl mx-auto py-8">
      <header className="mb-12">
        <h2 className="font-headline text-4xl font-extrabold text-on-surface tracking-tight mb-2">Exercise Sessions</h2>
        <p className="text-on-surface-variant font-medium">Apply your theoretical knowledge in practical modelling scenarios.</p>
      </header>

      <div className="grid grid-cols-1 gap-4">
        {EXERCISE_SESSIONS.map((session) => (
          <ExerciseItem 
            key={session.id} 
            session={session} 
            isExpanded={expandedId === session.id}
            onToggle={() => setExpandedId(prev => prev === session.id ? null : session.id)}
            userSettings={userSettings}
          />
        ))}
      </div>

      <div className="mt-12 p-8 rounded-3xl bg-surface-container-high border border-outline-variant/10">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-primary/10 rounded-2xl">
            <CheckCircle2 size={24} className="text-primary" />
          </div>
          <div>
            <h4 className="font-bold text-on-surface mb-2 text-lg">Mastery Progression</h4>
            <p className="text-sm text-on-surface-variant font-medium leading-relaxed">
              Exercise sessions become available as you progress through the corresponding chapters. 
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
