import { useEffect, useState } from 'react';
import { ALGORITHM_ORDER, ALGORITHMS_META } from './data/algorithmsMeta';
import { Header } from './components/Header';
import { HomeScreen } from './components/HomeScreen';
import { LearnWorkspace } from './components/LearnWorkspace';
import { QuizView } from './components/QuizView';
import { AlgorithmId, AppView, UserProgress } from './types/algorithm';

const STORAGE_KEY = 'algolearn_progress_v1';

const DEFAULT_PROGRESS: UserProgress = {
  bestScores: {
    'merge-sort': null,
    'quick-sort': null,
    'radix-sort': null,
    'bucket-sort': null,
    'kmp-search': null,
    'fibonacci-search': null,
  },
  completed: {
    'merge-sort': false,
    'quick-sort': false,
    'radix-sort': false,
    'bucket-sort': false,
    'kmp-search': false,
    'fibonacci-search': false,
  },
};

function loadInitialProgress(): UserProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    return {
      bestScores: {
        ...DEFAULT_PROGRESS.bestScores,
        ...(parsed.bestScores ?? {}),
      },
      completed: {
        ...DEFAULT_PROGRESS.completed,
        ...(parsed.completed ?? {}),
      },
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>('home');
  const [activeAlgo, setActiveAlgo] = useState<AlgorithmId>('merge-sort');
  const [progress, setProgress] = useState<UserProgress>(loadInitialProgress);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const handleGoHome = () => {
    setCurrentView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectLearn = (id: AlgorithmId) => {
    setActiveAlgo(id);
    setCurrentView('learn');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectQuiz = (id: AlgorithmId) => {
    setActiveAlgo(id);
    setCurrentView('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCompleteQuiz = (id: AlgorithmId, score: number) => {
    setProgress((prev) => {
      const prevBest = prev.bestScores[id];
      const nextBest = prevBest === null ? score : Math.max(prevBest, score);
      return {
        bestScores: {
          ...prev.bestScores,
          [id]: nextBest,
        },
        completed: {
          ...prev.completed,
          [id]: true,
        },
      };
    });
  };

  return (
    <div className="min-h-screen bg-[#090D16] text-slate-100 flex flex-col">
      <Header
        currentView={currentView}
        activeAlgo={activeAlgo}
        progress={progress}
        onGoHome={handleGoHome}
        onSelectAlgo={handleSelectLearn}
      />

      {/* Mobile & Tablet Algorithm Switcher Bar */}
      <nav
        aria-label="Mobile algorithm navigation"
        className="flex lg:hidden items-center gap-2 overflow-x-auto border-b border-slate-800/80 bg-[#0D1322] px-4 py-2 text-xs font-medium"
      >
        <button
          type="button"
          onClick={handleGoHome}
          className={`rounded-md px-2.5 py-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
            currentView === 'home'
              ? 'bg-sky-500 text-slate-950 font-semibold'
              : 'text-slate-300 hover:bg-slate-800'
          }`}
        >
          Overview
        </button>
        {ALGORITHM_ORDER.map((id) => {
          const isActive = currentView !== 'home' && activeAlgo === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => handleSelectLearn(id)}
              className={`rounded-md px-2.5 py-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? 'bg-sky-500 text-slate-950 font-semibold'
                  : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              {ALGORITHMS_META[id].shortTitle}
            </button>
          );
        })}
      </nav>

      <div className="flex-1">
        {currentView === 'home' && (
          <HomeScreen
            progress={progress}
            onSelectLearn={handleSelectLearn}
            onSelectQuiz={handleSelectQuiz}
          />
        )}

        {currentView === 'learn' && (
          <LearnWorkspace
            algorithmId={activeAlgo}
            bestQuizScore={progress.bestScores[activeAlgo]}
            onBackHome={handleGoHome}
            onStartQuiz={() => handleSelectQuiz(activeAlgo)}
          />
        )}

        {currentView === 'quiz' && (
          <QuizView
            algorithmId={activeAlgo}
            onCompleteQuiz={handleCompleteQuiz}
            onBackToLearn={() => setCurrentView('learn')}
            onNextAlgorithm={(nextId) => handleSelectLearn(nextId)}
            onBackHome={handleGoHome}
          />
        )}
      </div>
    </div>
  );
}
