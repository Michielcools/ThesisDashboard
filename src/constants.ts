import { Chapter, ExerciseSession } from './types';

export const ALL_CHAPTERS: Chapter[] = [
  { 
    id: 1, 
    title: 'Chapter 1: Introduction to Enterprise modelling', 
    status: 'completed',
    breakdown: [
      { id: 'c1-l1', title: 'Chapter 1: Introduction to Enterprise Modelling', type: 'lecture' },
      { 
        id: 'c1-q1', 
        title: 'Introduction to Enterprise Modelling', 
        type: 'quiz', 
        metadata: '3 Questions',
        totalGrade: 100,
        peerAverage: 82,
        questionGrades: [
          { questionNumber: 1, score: 100, topic: 'Definition of Enterprise Modelling' },
          { questionNumber: 2, score: 100, topic: 'Merode Goal' },
          { questionNumber: 3, score: 100, topic: 'Modelling Layers' }
        ]
      }
    ]
  },
  { 
    id: 2, 
    title: 'Chapter 2: From Demand to Supply', 
    status: 'completed',
    breakdown: [
      { id: 'c2-l1', title: 'Chapter 2 - From Demand to Supply', type: 'lecture' },
      { 
        id: 'c2-q1', 
        title: 'From demand to supply', 
        type: 'quiz', 
        metadata: '1 Question',
        totalGrade: 100,
        peerAverage: 90,
        questionGrades: [
          { questionNumber: 1, score: 100, topic: 'Demand to Supply Chain' }
        ]
      },
      { 
        id: 'c2-e1', 
        title: 'Exercise session 1', 
        type: 'exercise', 
        metadata: '8 Questions',
        totalGrade: 38,
        peerAverage: 82,
        questionGrades: Array.from({ length: 8 }, (_, i) => ({ 
          questionNumber: i + 1, 
          score: [40, 30, 45, 35, 40, 30, 45, 39][i],
          topic: ['Requirements Analysis', 'Stakeholder Identification', 'Process Mapping', 'Resource Allocation', 'Supply Chain Flow', 'Value Proposition', 'Demand Estimation', 'Market Analysis'][i]
        }))
      }
    ]
  },
  { 
    id: 3, 
    title: 'Chapter 3: Merode Overview', 
    status: 'completed', 
    breakdown: [
      { id: 'c3-l1', title: 'MERODE Overview', type: 'lecture' },
      { 
        id: 'c3-q1', 
        title: 'Merode', 
        type: 'quiz', 
        metadata: '3 Questions',
        totalGrade: 66,
        peerAverage: 68,
        questionGrades: [
          { questionNumber: 1, score: 100, topic: 'Merode Principles' },
          { questionNumber: 2, score: 100, topic: 'Object-Event Table' },
          { questionNumber: 3, score: 0, topic: 'State Machines' }
        ]
      },
      { 
        id: 'c3-u1', 
        title: 'Check your understanding: Course Grades System', 
        type: 'check', 
        metadata: '4 Questions',
        totalGrade: 100,
        peerAverage: 75,
        questionGrades: [
          { questionNumber: 1, score: 100, topic: 'Grade System Entities' },
          { questionNumber: 2, score: 100, topic: 'Grade Calculations' },
          { questionNumber: 3, score: 100, topic: 'Student Relationships' },
          { questionNumber: 4, score: 100, topic: 'System Constraints' }
        ]
      }
    ]
  },
  { 
    id: 4, 
    title: 'Chapter 4: EDG', 
    status: 'in-progress',
    progress: 15,
    breakdown: [
      { id: 'c4-i1', title: 'The Existence Dependency Graph: Basics', type: 'lecture' },
      { 
        id: 'c4-q1', 
        title: 'Basic EDG Quiz', 
        type: 'quiz', 
        metadata: '6 Questions',
        totalGrade: 67,
        peerAverage: 70,
        questionGrades: [
          { questionNumber: 1, score: 100, topic: 'Existence Dependencies' },
          { questionNumber: 2, score: 100, topic: 'Mandatory Dependencies' },
          { questionNumber: 3, score: 100, topic: 'Optional Dependencies' },
          { questionNumber: 4, score: 100, topic: 'Cardinality Rules' },
          { questionNumber: 5, score: 0, topic: 'Graph Structure' },
          { questionNumber: 6, score: 0, topic: 'Consistency Rules' }
        ]
      },
      { id: 'c4-i2', title: 'Creating an Existence Dependency Graph', type: 'lecture' },
      { 
        id: 'c4-e2', 
        title: 'Exercise Session 2', 
        type: 'exercise', 
        metadata: '6 Questions',
        preparations: [
          {
            title: 'Preparing for exercise session 2',
            metadata: '15 Questions',
            status: 'completed',
            score: 80,
            peerAverage: 72,
            questionGrades: Array.from({ length: 15 }, (_, i) => ({
              questionNumber: i + 1,
              score: [100, 100, 100, 100, 100, 100, 100, 100, 0, 100, 100, 100, 100, 0, 0][i]
            }))
          }
        ]
      },
      { id: 'c4-q2', title: 'EDG Advanced Quizzes', type: 'quiz', metadata: '9 Questions' },
      { id: 'c4-q3', title: 'Analyzing EDGs', type: 'quiz', metadata: '4 Questions' }
    ]
  },
  { 
    id: 5, 
    title: 'Chapter 5: OET', 
    status: 'upcoming',
    breakdown: [
      { id: 'c5-l1', title: 'Object Interaction', type: 'lecture' },
      { id: 'c5-e1', title: 'Exercise: Commercial company', type: 'exercise' },
      { id: 'c5-q1', title: 'OET', type: 'quiz', metadata: '1 Question' }
    ]
  },
  { 
    id: 6, 
    title: 'Chapter 6: Single FSM, Consistency Checking, Global Behaviour', 
    status: 'locked',
    breakdown: [
      { id: 'c6-l1', title: 'Single object behaviour', type: 'lecture' },
      { id: 'c6-d1', title: 'Creating FSMs - Demo', type: 'lecture' },
      { id: 'c6-q1', title: 'FSM Quizzes', type: 'quiz', metadata: '3 Questions' },
      { id: 'c6-e1', title: 'Exercise session 3', type: 'exercise', metadata: '15 Questions' },
      { id: 'c6-l2', title: 'GlobalBehavior and ConsistencyChecking', type: 'lecture' },
      { id: 'c6-q2', title: 'Global Behaviour', type: 'quiz', metadata: '15 Questions' },
      { id: 'c6-e2', title: 'Exercise Session 4', type: 'exercise', metadata: '9 Questions' },
      { id: 'c6-h1', title: 'Homework 2', type: 'homework' },
      { id: 'c6-q3', title: 'FSMs - additional exercises', type: 'quiz', metadata: '6 Questions' }
    ]
  },
  { 
    id: 7, 
    title: 'Software Testing', 
    status: 'locked',
    breakdown: [
      { id: 'st-e1', title: 'Exercise Session 5', type: 'exercise', metadata: '14 Questions' }
    ]
  },
  { 
    id: 8, 
    title: 'Chapter 7: Attributes and Constraints', 
    status: 'locked',
    breakdown: [
      { id: 'c7-l1', title: 'Attributes and Constraints', type: 'lecture' },
      { id: 'c7-q1', title: 'Attributes and Constraints', type: 'quiz', metadata: '4 Questions' },
      { id: 'c7-e1', title: 'Exercise Session 6', type: 'exercise', metadata: '10 Questions' }
    ]
  },
  { 
    id: 9, 
    title: 'Domain Modelling Patterns & Generic Domain Models (not in the handbook)', 
    status: 'locked',
    breakdown: [
      { id: 'dm-l1', title: 'Basic Modelling Patterns', type: 'lecture' },
      { id: 'dm-e1', title: 'Exercise Session 7', type: 'exercise' },
      { id: 'dm-l2', title: 'Generic Domain Models', type: 'lecture' },
      { id: 'dm-e2', title: 'Exercise Session 8', type: 'exercise', metadata: '4 Questions' }
    ]
  },
  { 
    id: 10, 
    title: 'Chapter 8: Inheritance', 
    status: 'locked',
    breakdown: [
      { id: 'c8-l1', title: 'Inheritance', type: 'lecture' },
      { id: 'c8-q1', title: 'Inheritance', type: 'quiz', metadata: '6 Questions' }
    ]
  },
  { 
    id: 11, 
    title: 'Chapter 9: Information System Services Layer + Extra', 
    status: 'locked',
    breakdown: [
      { id: 'c9-l1', title: 'IS Services Layer', type: 'lecture' },
      { id: 'c9-q1', title: 'Chapter 9 Quiz', type: 'quiz', metadata: '2 Questions' }
    ]
  },
  { 
    id: 12, 
    title: 'Chapter 10: Business Process Layer', 
    status: 'locked',
    breakdown: [
      { id: 'c10-l1', title: 'Bridging Business Process Modelling and Domain Modelling', type: 'lecture' },
      { id: 'c10-q1', title: 'Chapter 10 Quiz', type: 'quiz', metadata: '2 Questions' }
    ]
  },
  { 
    id: 13, 
    title: 'Chapter 11: Introduction to MDE and model transformations', 
    status: 'locked',
    breakdown: [
      { id: 'c11-l1', title: 'Model Transformations', type: 'lecture' },
      { id: 'c11-q1', title: 'Chapter 11 Quiz', type: 'quiz', metadata: '3 Questions' }
    ]
  },
  { 
    id: 14, 
    title: 'Chapter 12: Application and Component Integration', 
    status: 'locked',
    breakdown: [
      { id: 'c12-l1', title: 'Application and Component Integration', type: 'lecture' },
      { id: 'c12-q1', title: 'Chapter 12 Quiz', type: 'quiz', metadata: '2 Questions' }
    ]
  },
];

export const EXERCISE_SESSIONS: ExerciseSession[] = [
  { 
    id: 1, 
    title: 'Exercise Session 1', 
    status: 'completed', 
    score: 38,
    peerAverage: 82,
    metadata: '8 Questions',
    chapterTitle: 'Chapter 2: From Demand to Supply',
    questionGrades: Array.from({ length: 8 }, (_, i) => ({ 
      questionNumber: i + 1, 
      score: [40, 30, 45, 35, 40, 30, 45, 39][i],
      topic: ['Requirements Analysis', 'Stakeholder Identification', 'Process Mapping', 'Resource Allocation', 'Supply Chain Flow', 'Value Proposition', 'Demand Estimation', 'Market Analysis'][i]
    }))
  },
  { 
    id: 2, 
    title: 'Exercise Session 2', 
    status: 'not-started',
    peerAverage: 75,
    metadata: '6 Questions',
    chapterTitle: 'Chapter 4: EDG',
    preparations: [
      {
        title: 'Preparing for exercise session 2',
        metadata: '15 Questions',
        status: 'completed',
        score: 80,
        peerAverage: 72,
        questionGrades: Array.from({ length: 15 }, (_, i) => ({
          questionNumber: i + 1,
          score: [100, 100, 100, 100, 100, 100, 100, 100, 0, 100, 100, 100, 100, 0, 0][i]
        }))
      }
    ]
  },
  { 
    id: 3, 
    title: 'Exercise Session 3', 
    status: 'locked',
    score: 0,
    peerAverage: 88,
    metadata: '15 Questions',
    chapterTitle: 'Chapter 6: Single FSM, Consistency Checking, Global Behaviour',
  },
  { 
    id: 4, 
    title: 'Exercise Session 4', 
    status: 'locked', 
    metadata: '9 Questions',
    chapterTitle: 'Chapter 6: Single FSM, Consistency Checking, Global Behaviour',
    preparations: [
      {
        title: 'Preparation for Exercise Session 4',
        metadata: '5 Questions',
        status: 'locked'
      }
    ]
  },
  { id: 5, title: 'Exercise Session 5', status: 'locked', metadata: '14 Questions', chapterTitle: 'Software Testing' },
  { id: 6, title: 'Exercise Session 6', status: 'locked', metadata: '10 Questions', chapterTitle: 'Chapter 7: Attributes and Constraints' },
  { id: 7, title: 'Exercise Session 7', status: 'locked', metadata: 'No questions', chapterTitle: 'Domain Modelling Patterns & Generic Domain Models' },
  { id: 8, title: 'Exercise Session 8', status: 'locked', metadata: '4 Questions', chapterTitle: 'Domain Modelling Patterns & Generic Domain Models' },
];

