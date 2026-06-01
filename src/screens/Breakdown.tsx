import { useState, useEffect } from 'react';
import { CheckCircle2, BookOpen, AlertCircle, ClipboardList, PlayCircle, RotateCcw, MessageSquare, ArrowRight, Sparkles, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Timeline from '../components/Timeline';
import { ALL_CHAPTERS } from '../constants';
import { BreakdownItem as IBreakdownItem, Recommendation as IRecommendation } from '../types';

function BreakdownItemComponent({ item, targetThreshold, comparePeers, focusedItemId }: { item: any; targetThreshold: number; comparePeers: boolean; focusedItemId?: string | null; key?: string }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const isCompleted = item.totalGrade !== undefined || item.type === 'lecture' || item.type === 'homework';
  const hasPreparations = item.preparations && item.preparations.length > 0;
  const isExpandable = (item.type === 'quiz' || item.type === 'check' || item.type === 'exercise') && (item.totalGrade !== undefined || hasPreparations);

  useEffect(() => {
    if (focusedItemId === item.id && isExpandable) {
      setIsExpanded(true);
      const element = document.getElementById(item.id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, [focusedItemId, item.id, isExpandable]);

  function getGradeColor(score: number) {
    if (score < 50) return 'bg-red-500/10 text-red-500';
    if (score < targetThreshold) return 'bg-orange-500/10 text-orange-500';
    return 'bg-primary/10 text-primary';
  }

  function getGradeTextColor(score: number) {
    if (score < 50) return 'text-red-500';
    if (score < targetThreshold) return 'text-orange-500';
    return 'text-primary';
  }

  return (
    <div 
      id={item.id}
      className={`border border-outline-variant/20 rounded-2xl transition-all group bg-surface-container-lowest overflow-hidden ${
        isExpandable ? 'cursor-pointer hover:shadow-md' : 'cursor-default'
      } ${
        isExpanded ? 'shadow-lg border-primary/20' : ''
      }`}
      onClick={() => isExpandable && setIsExpanded(!isExpanded)}
    >
      <div className="p-6 flex items-center gap-6">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
          !isCompleted ? 'bg-surface-container text-on-surface-variant/40' :
          item.type === 'lecture' ? 'bg-primary-container text-white' :
          item.type === 'quiz' ? 'bg-secondary/10 text-secondary' :
          item.type === 'exercise' ? 'bg-surface-container text-primary' :
          item.type === 'homework' ? 'bg-on-surface/5 text-on-surface' :
          'bg-primary/10 text-primary'
        }`}>
          {item.type === 'lecture' ? <PlayCircle size={24} /> :
           item.type === 'quiz' || item.type === 'homework' ? <ClipboardList size={24} /> :
           item.type === 'exercise' ? <BookOpen size={24} /> :
           item.type === 'check' ? <CheckCircle2 size={24} /> :
          <AlertCircle size={24} />}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-start mb-1 gap-4">
            <h4 className="font-bold text-on-surface text-base group-hover:text-primary transition-colors leading-tight">{item.title}</h4>
            <div className="flex items-center gap-3 shrink-0">
              {item.totalGrade !== undefined && (
                <span className={`text-sm font-black px-3 py-1 rounded-full ${getGradeColor(item.totalGrade)}`}>
                  {item.totalGrade}%
                </span>
              )}
              {item.metadata && <span className="text-[10px] font-bold text-on-surface-variant bg-surface-container px-2 py-0.5 rounded-full whitespace-nowrap">{item.metadata}</span>}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest">{item.type}</p>
            {!isCompleted && (item.type === 'quiz' || item.type === 'exercise') && (
              <span className="text-[8px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded bg-outline-variant/20 text-on-surface-variant/60">Not Completed</span>
            )}
          </div>
        </div>
        
        {isExpandable ? (
          isExpanded ? <ChevronUp size={20} className="text-primary" /> : <ChevronDown size={20} className="text-on-surface-variant/40 group-hover:text-primary transition-colors" />
        ) : null}
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-surface-container-low border-t border-outline-variant/10 px-6 py-4"
          >
            {comparePeers && item.peerAverage !== undefined && (
              <div className="bg-surface-container-lowest/50 p-3 rounded-xl border border-outline-variant/10 mb-4 flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <Sparkles size={14} className="text-on-surface-variant/40" />
                  <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Cohort Comparison</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[9px] font-bold text-on-surface-variant uppercase opacity-60">Avg</span>
                  <span className="text-xs font-black text-on-surface-variant">{item.peerAverage}%</span>
                </div>
              </div>
            )}

            {item.preparations && item.preparations.length > 0 && (
              <div className="space-y-3 mb-6">
                <p className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest pl-1">Preparations</p>
                {item.preparations.map((prep: any, idx: number) => (
                  <div key={idx} className="bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/10">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="text-xs font-bold text-on-surface">{prep.title}</p>
                        <p className="text-[10px] text-on-surface-variant">{prep.metadata}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        {prep.score !== undefined && (
                          <span className={`text-xs font-black px-2 py-0.5 rounded-full ${getGradeColor(prep.score)}`}>
                            {prep.score}%
                          </span>
                        )}
                        <span className="text-[8px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded bg-outline-variant/20 text-on-surface-variant/60">
                          {prep.status.replace('-', ' ')}
                        </span>
                      </div>
                    </div>
                    {prep.questionGrades && (
                      <div className="grid grid-cols-5 gap-2 mt-3 pt-3 border-t border-outline-variant/5">
                        {prep.questionGrades.map((q: any) => (
                          <div key={q.questionNumber} className="text-center">
                            <p className="text-[8px] font-bold text-on-surface-variant/40 uppercase mb-0.5">Q{q.questionNumber}</p>
                            <p className={`text-[10px] font-black ${getGradeTextColor(q.score)}`}>{q.score}%</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {item.questionGrades?.map((q: any) => (
                <div key={q.questionNumber} className="bg-surface-container-lowest p-3 rounded-xl border border-outline-variant/10 flex flex-col gap-1">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold text-on-surface-variant uppercase">Q{q.questionNumber}</span>
                    <span className={`text-xs font-black ${getGradeTextColor(q.score)}`}>
                      {q.score}%
                    </span>
                  </div>
                  {q.topic && (
                    <span className="text-[8px] font-bold text-on-surface-variant/60 uppercase tracking-tighter truncate" title={q.topic}>{q.topic}</span>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}


function RecommendationItem({ rec, onAction }: any) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div 
      className={`w-full text-left bg-surface-container-lowest rounded-2xl border transition-all overflow-hidden ${
        isExpanded ? 'shadow-lg border-primary/20' : 'hover:shadow-md border-transparent'
      }`}
    >
      <button 
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full p-6 flex items-center gap-4 group"
      >
        <rec.icon size={24} className={rec.color} />
        <div className="flex-1 text-left">
          <p className="text-sm font-bold text-on-surface group-hover:text-primary transition-colors">{rec.title}</p>
          <p className="text-[10px] text-on-surface-variant font-medium">{rec.subtitle}</p>
        </div>
        {isExpanded ? <ChevronUp size={16} className="text-primary" /> : <ChevronDown size={16} className="text-on-surface-variant/40 group-hover:text-primary" />}
      </button>
      
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-surface-container-low/50 px-6 pb-6 pt-2"
          >
            <p className="text-xs text-on-surface-variant leading-relaxed font-medium pl-10 border-l-2 border-primary/20 mb-4">
              {rec.explanation}
            </p>
            
            {rec.targetId && !rec.title.toLowerCase().includes('lecture') && (
              <div className="pl-10">
                <button 
                  onClick={() => onAction(rec.targetId)}
                  className="w-full flex items-center justify-center gap-2 bg-primary text-white py-3 rounded-xl text-sm font-bold hover:bg-primary-container transition-all active:scale-[0.98] shadow-md"
                >
                  {rec.title.toLowerCase().includes('quiz') ? 'View Quiz' : 'View Session'}
                  <ArrowRight size={16} />
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Breakdown({ 
  selectedChapterId, 
  onChapterSelect,
  onTabChange,
  deadlines,
  userSettings
}: { 
  selectedChapterId: number; 
  onChapterSelect: (id: number) => void;
  onTabChange: (tab: string) => void;
  deadlines: Record<number, string>;
  userSettings: { comparePeers: boolean; targetGrade: string };
}) {
  const currentChapter = ALL_CHAPTERS.find(ch => ch.id === selectedChapterId) || ALL_CHAPTERS[0];

  // Dynamic threshold based on goal
  const targetThreshold = {
    excellence: 85,
    higher: 75,
    passing: 55, // User said 10-13, 10/20 is 50%, 13/20 is 65%. 55% is a safe target for "passing" (Foundational)
  }[userSettings.targetGrade as 'excellence' | 'higher' | 'passing'] || 55;

  const deadlineStr = deadlines[selectedChapterId];
  const isDeadlinePassed = (() => {
    if (!deadlineStr || selectedChapterId !== 4) return false;
    const [d, m, y] = deadlineStr.split('-').map(Number);
    const deadlineDate = new Date(y, m - 1, d);
    const targetDate = new Date(2024, 2, 12); // 12-03-2024
    return deadlineDate < targetDate;
  })();

  const [focusedItemId, setFocusedItemId] = useState<string | null>(null);

  const handleRecommendationAction = (targetId: string, _title: string) => {
    setFocusedItemId(targetId);
  };

  const baseRecommendationsInitial = selectedChapterId === 1 ? [
    { 
      title: 'Chapter Review Complete', 
      subtitle: 'Module activities completed', 
      icon: CheckCircle2, 
      color: 'text-primary',
      explanation: 'The chapter is complete for now, you can always revisit it if you want to review the material.'
    }
  ] : selectedChapterId === 2 ? [
    { 
      title: 'Review "Business Process Layer" Section', 
      subtitle: 'Master the Fundamentals', 
      icon: PlayCircle, 
      color: 'text-secondary',
      explanation: "A quick review of the Business Process Layer will help clarify how demand is structured before it becomes supply. Understanding these basics is essential for identifying the patterns you'll encounter in Exercise Session 1.",
      targetId: 'c2-l1'
    },
    { 
      title: 'Revisit Exercise Session 1', 
      subtitle: 'Strengthen Your Practical Logic', 
      icon: RotateCcw, 
      color: 'text-primary',
      explanation: "Since your score on the first exercise session was lower than expected, we recommend taking another look at these problems. Practical application is key to mastering the 'Demand to Supply' transition, and refining these skills now will make later chapters much easier.",
      targetId: 'c2-e1'
    },
  ] : selectedChapterId === 3 ? [
    { 
      title: 'Study "MERODE Object Types" Definitions', 
      subtitle: 'Refine Your Technical Vocabulary', 
      icon: PlayCircle, 
      color: 'text-primary',
      explanation: "We've noticed some minor inconsistencies in how you're defining object types in later modules. Revisiting the definitions section in the Chapter 3 lecture will help ensure your MERODE foundation is rock-solid.",
      targetId: 'c3-l1'
    },
    { 
      title: 'Refresh Your Knowledge on MERODE Basics', 
      subtitle: 'Calibrate Core Concepts', 
      icon: RotateCcw, 
      color: 'text-secondary',
      explanation: "Take a moment to review the introductory concepts of Chapter 3. Re-engaging with these foundational definitions now will help you avoid common pitfalls when building more complex models in the upcoming chapters.",
      targetId: 'c3-q1'
    },
    { 
      title: 'Check the Forum for Object Type Q&A', 
      subtitle: 'Deep Dive into Definitions', 
      icon: MessageSquare, 
      color: 'text-primary',
      explanation: "Peer discussions on MERODE object types often cover the subtle differences that aren't immediately obvious. Browsing these threads is a great way to deepen your understanding beyond the basic lecture material."
    },
  ] : selectedChapterId === 4 ? [
    { 
      title: 'Watch "Creating an Existence Dependency Graph"', 
      subtitle: 'Prioritize Advanced Theory', 
      icon: PlayCircle, 
      color: 'text-primary',
      explanation: isDeadlinePassed 
        ? "It is important to move onto the rest of the chapter instead of revisiting old material since your deadline has passed."
        : "You've mastered the EDG basics and passed the initial quiz. Since your deadline for this chapter is approaching, we recommend moving on to the advanced lecture content before circling back to improve your quiz score.",
      targetId: 'c4-i2'
    },
    { 
      title: 'Engage with Exercise Session 2', 
      subtitle: 'Practical Skill Validation', 
      icon: ClipboardList, 
      color: 'text-secondary',
      explanation: isDeadlinePassed
        ? "It is important to move onto the rest of the chapter instead of revisiting old material since your deadline has passed."
        : "Hands-on implementation is the most effective way to validate your theoretical understanding. Completing this exercise session will bridge the gap between lecture concepts and practical modeling proficiency.",
      targetId: 'c4-e2'
    },
    ...(isDeadlinePassed ? [] : [{ 
      title: 'Revisit Basic EDG Lecture & Quiz', 
      subtitle: 'Refine Your Fundamentals', 
      icon: RotateCcw, 
      color: 'text-primary',
      explanation: "Once you've finished the rest of the chapter, return to the basics to reinforce your understanding. This review will help you master the core concepts and achieve a higher grade on the introductory quiz.",
      targetId: 'c4-q1'
    }]),
  ] : selectedChapterId === 5 ? [
    { 
      title: 'Watch the "Object Interaction" Lecture', 
      subtitle: 'Master Event-Driven Logic', 
      icon: PlayCircle, 
      color: 'text-primary',
      explanation: "Start your Chapter 5 journey by diving into the core lecture on Object Interaction. This session provides the theoretical foundation needed to understand how different entities communicate within the MERODE framework.",
      targetId: 'c5-l1'
    },
    { 
      title: 'Take the "Object Interaction Quiz"', 
      subtitle: 'Validate Your Understanding', 
      icon: ClipboardList, 
      color: 'text-secondary',
      explanation: "Once you've finished the lecture, test your knowledge with the module quiz. It's designed to highlight key concepts and identify any areas where you might need a quick review before moving on to practical exercises.",
      targetId: 'c5-q1'
    },
    { 
      title: 'Review Forum Questions & Peer Insights', 
      subtitle: 'Learn from the OET Community', 
      icon: MessageSquare, 
      color: 'text-primary',
      explanation: "Dive into the latest forum discussions to see how your peers are approaching Object Interaction Tables. Exploring these common questions and shared insights can provide valuable context and clarify complex edge cases."
    },
  ] : [
    { 
      title: `Rewatch Chapter ${currentChapter.id} Lecture`, 
      subtitle: userSettings.comparePeers ? 'Optimize Your Score' : 'Master Core Concepts', 
      icon: PlayCircle, 
      color: 'text-primary',
      explanation: "Your quiz results suggest some confusion with key structural terminology. Reviewing the first 15 minutes of the core lecture will help clarify these concepts and bridge your current knowledge gap."
    },
    { 
      title: `Revisit Chapter ${currentChapter.id} Quiz`, 
      subtitle: `Target: ${userSettings.targetGrade === 'excellence' ? 'Achieve Excellence' : 'Improve Retention'}`, 
      icon: RotateCcw, 
      color: 'text-secondary',
      explanation: "Retrying the quiz after a short break is a proven way to improve long-term memory. While your initial score shows a solid start, focused practice on these specific edge cases will help you reach your target grade."
    },
    { 
      title: 'Explore Peer Discussions', 
      subtitle: userSettings.comparePeers ? 'Insights from Your Cohort' : 'Learn from the Community', 
      icon: MessageSquare, 
      color: 'text-primary',
      explanation: "Your peers are actively discussing these same concepts in the forum. Reviewing their insights and questions often provides a fresh perspective on the chapter's most challenging topics."
    },
  ];

  const recommendations = baseRecommendationsInitial.map(rec => {
    if (!rec.targetId) return rec;

    const item = currentChapter.breakdown?.find(b => b.id === rec.targetId);
    if (!item || item.totalGrade === undefined) return rec;

    let extraNote = "";
    
    // Analyze failed questions/topics for explicit feedback
    if (item.questionGrades) {
      const failedQuestions = item.questionGrades.filter(q => q.score < targetThreshold);
      if (failedQuestions.length > 0) {
        const qNumbers = failedQuestions.map(q => `Q${q.questionNumber}`).join(', ');
        const topics = Array.from(new Set(failedQuestions.map(q => q.topic).filter(Boolean)));
        
        if (topics.length > 0) {
          extraNote += ` Specifically, ${qNumbers} focused on ${topics.join(', ')} where the concepts weren't fully grasped. Focused review on these topics is highly recommended.`;
        } else {
          extraNote += ` Re-evaluating your approach to the concepts in ${qNumbers} will help close the knowledge gap.`;
        }
      }
    }

    // Rule 1: Below Peer Average
    if (userSettings.comparePeers && item.peerAverage !== undefined && item.totalGrade < item.peerAverage) {
      extraNote += ` Additionally, your current score is below the cohort average of ${item.peerAverage}%.`;
    }

    // Rule 2: Below Target Grade (only for higher targets)
    if (userSettings.targetGrade !== 'passing' && item.totalGrade < targetThreshold) {
      extraNote += ` Improving this will help you reach your ${userSettings.targetGrade} target (${targetThreshold}%).`;
    }

    if (extraNote) {
      return {
        ...rec,
        explanation: rec.explanation + extraNote
      };
    }

    return rec;
  });

  return (
    <div className="grid grid-cols-12 gap-10">
      {/* Left Column: The Academic Spine */}
      <div className="col-span-12 lg:col-span-3">
        <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary mb-8 opacity-70">Course Spine</h3>
        <Timeline chapters={ALL_CHAPTERS} activeChapterId={selectedChapterId} onChapterSelect={onChapterSelect} deadlines={deadlines} />
      </div>

      {/* Center Column: Detailed Breakdown */}
      <div className="col-span-12 lg:col-span-5 space-y-6">
        <motion.div 
          key={selectedChapterId}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-surface-container-lowest p-8 rounded-[2rem] shadow-sm border border-outline-variant/15"
        >
          <div className="flex justify-between items-start mb-8">
            <div>
              <div className="flex items-center gap-3">
                <h3 className="text-2xl font-bold text-on-surface tracking-tight font-headline">{currentChapter.title} Breakdown</h3>
                {isDeadlinePassed && (
                  <span className="text-[10px] font-black uppercase tracking-wider px-2 py-1 rounded bg-red-500/10 text-red-500 border border-red-500/20">
                    Deadline Passed
                  </span>
                )}
              </div>
              <p className="text-sm text-on-surface-variant mt-1 font-medium">Deep dive into the core concepts for this module.</p>
            </div>
            <div className="text-right">
              {/* Status information removed per request */}
            </div>
          </div>

          {/* Dynamic Content */}
          <div className="space-y-4">
            {currentChapter.breakdown?.map((item) => (
              <BreakdownItemComponent key={item.id} item={item} targetThreshold={targetThreshold} comparePeers={userSettings.comparePeers} focusedItemId={focusedItemId} />
            ))}
          </div>
        </motion.div>
      </div>

      {/* Right Column: Recommendations */}
      <div className="col-span-12 lg:col-span-4 space-y-6">
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-surface-container p-8 rounded-[2rem] h-full flex flex-col"
        >
          <div className="flex items-center gap-2 mb-8">
            <Sparkles size={16} className="text-primary" />
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-primary">Atelier Recommends</h3>
          </div>
          
          <div className="space-y-4 flex-grow">
            {recommendations.map((rec, i) => (
              <RecommendationItem key={i} rec={rec} onAction={(id: string) => handleRecommendationAction(id, rec.title)} />
            ))}

            <div className="h-px bg-outline-variant/30 my-4" />

            {selectedChapterId < ALL_CHAPTERS.length && ALL_CHAPTERS[selectedChapterId].status !== 'locked' && (
              <button 
                onClick={() => onChapterSelect(selectedChapterId + 1)}
                className="w-full text-left p-6 bg-primary text-white rounded-2xl flex items-center gap-4 hover:bg-primary-container transition-all active:scale-[0.98] group shadow-xl"
              >
                <ArrowRight size={24} />
                <div className="flex-1">
                  <p className="text-sm font-bold">Continue {ALL_CHAPTERS[selectedChapterId].title}</p>
                  <p className="text-[10px] text-white/70 italic font-medium">Next Module in Curriculum</p>
                </div>
                <ArrowRight size={20} className="text-white/50 group-hover:text-white transition-colors group-hover:translate-x-1" />
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
