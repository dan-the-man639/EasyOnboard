import { createContext, useContext, useState, useCallback, useMemo } from 'react';
import { TASKS, PHASES, getTasksByPhase, getNextTask } from '../data/tasks';

const ProgressContext = createContext(null);

const STORAGE_KEY = 'td-onboard-progress';

const PRELOADED_TASKS = ['hr-paperwork', 'laptop-setup', 'meet-lead', 'slack-channels', 'vpn-setup'];

function loadProgress() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
  } catch {}
  return {
    completedTasks: [...PRELOADED_TASKS],
    readArticles: ['cos', 'pay-team'],
    userName: 'Jordan Smith',
    startDay: 3,
  };
}

function saveProgress(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {}
}

export function ProgressProvider({ children }) {
  const [state, setState] = useState(loadProgress);

  const completeTask = useCallback((taskId) => {
    setState((prev) => {
      if (prev.completedTasks.includes(taskId)) return prev;
      const next = { ...prev, completedTasks: [...prev.completedTasks, taskId] };
      saveProgress(next);
      return next;
    });
  }, []);

  const uncompleteTask = useCallback((taskId) => {
    setState((prev) => {
      const next = { ...prev, completedTasks: prev.completedTasks.filter((id) => id !== taskId) };
      saveProgress(next);
      return next;
    });
  }, []);

  const markArticleRead = useCallback((articleId) => {
    setState((prev) => {
      if (prev.readArticles.includes(articleId)) return prev;
      const next = { ...prev, readArticles: [...prev.readArticles, articleId] };
      saveProgress(next);
      return next;
    });
  }, []);

  const resetProgress = useCallback(() => {
    const fresh = {
      completedTasks: [...PRELOADED_TASKS],
      readArticles: ['cos', 'pay-team'],
      userName: 'Jordan Smith',
      startDay: 3,
    };
    saveProgress(fresh);
    setState(fresh);
  }, []);

  const value = useMemo(() => {
    const totalTasks = TASKS.length;
    const completedCount = state.completedTasks.length;
    const progressPercent = totalTasks > 0 ? Math.round((completedCount / totalTasks) * 100) : 0;

    const phaseProgress = PHASES.map((phase) => {
      const phaseTasks = getTasksByPhase(phase.id);
      const done = phaseTasks.filter((t) => state.completedTasks.includes(t.id)).length;
      return {
        ...phase,
        total: phaseTasks.length,
        completed: done,
        isComplete: done === phaseTasks.length,
        percent: phaseTasks.length > 0 ? Math.round((done / phaseTasks.length) * 100) : 0,
      };
    });

    const nextTask = getNextTask(state.completedTasks);

    return {
      ...state,
      totalTasks,
      completedCount,
      progressPercent,
      phaseProgress,
      nextTask,
      completeTask,
      uncompleteTask,
      markArticleRead,
      resetProgress,
    };
  }, [state, completeTask, uncompleteTask, markArticleRead, resetProgress]);

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider');
  return ctx;
}
