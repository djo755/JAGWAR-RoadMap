import { create } from "zustand";

interface State {
  progress: Record<string, boolean>;
  notes: Record<string, string>;
  daily: Record<string, number>;
  streak: number;
  lastActive: string | null;
  toggle: (id: string) => void;
  setNote: (id: string, text: string) => void;
  load: () => Promise<void>;
  reset: () => void;
}

const STREAK_KEY = "roadmap_streak";
const MILESTONE_KEY = "roadmap_milestone";

function computeStreak(last: string | null): number {
  if (!last) return 1;
  const today = new Date().toDateString();
  const yesterday = new Date(Date.now() - 86400000).toDateString();
  const stored = localStorage.getItem(STREAK_KEY);
  const prev = stored ? JSON.parse(stored) : { streak: 0, last: null };

  if (prev.last === today) return prev.streak;
  if (prev.last === yesterday) return prev.streak + 1;
  return 1;
}

function playClick() {
  try {
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.frequency.value = 880;
    gain.gain.setValueAtTime(0.05, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
    osc.start();
    osc.stop(ctx.currentTime + 0.1);
  } catch {}
}

export const useProgress = create<State>((set, get) => ({
  progress: {},
  notes: {},
  daily: {},
  streak: 0,
  lastActive: null,

  toggle: (id) => {
    const next = { ...get().progress, [id]: !get().progress[id] };
    set({ progress: next });
    (window as any).api.saveProgress(next);

    const streak = computeStreak(get().lastActive);
    const now = new Date().toDateString();
    localStorage.setItem(STREAK_KEY, JSON.stringify({ streak, last: now }));
    set({ streak, lastActive: now });

    const daily = { ...get().daily };
    daily[now] = Math.max(0, (daily[now] || 0) + (next[id] ? 1 : -1));
    set({ daily });
    (window as any).api.saveDaily(daily);

    if (next[id] && localStorage.getItem("jagwar_sound") !== "false") {
      playClick();
    }

    const done = Object.values(next).filter(Boolean).length;
    const total = 72;
    const pct = (done / total) * 100;
    const last = Number(localStorage.getItem(MILESTONE_KEY) || 0);
    const milestones = [25, 50, 75, 100];
    for (const m of milestones) {
      if (pct >= m && last < m) {
        localStorage.setItem(MILESTONE_KEY, String(m));
        (window as any).api.notify("JAGWAR", `Milestone: ${m}%`);
      }
    }
  },

  setNote: (id, text) => {
    const notes = { ...get().notes, [id]: text };
    set({ notes });
    (window as any).api.saveNotes(notes);
  },

  load: async () => {
    const data = await (window as any).api.loadProgress();
    const notes = await (window as any).api.loadNotes();
    const daily = await (window as any).api.loadDaily();
    const stored = localStorage.getItem(STREAK_KEY);
    const streakData = stored ? JSON.parse(stored) : { streak: 0, last: null };
    set({
      progress: data || {},
      notes: notes || {},
      daily: daily || {},
      streak: streakData.streak,
      lastActive: streakData.last,
    });
  },

  reset: () => {
    set({ progress: {}, notes: {}, daily: {}, streak: 0, lastActive: null });
    (window as any).api.saveProgress({});
    (window as any).api.saveNotes({});
    (window as any).api.saveDaily({});
    localStorage.removeItem(STREAK_KEY);
    localStorage.removeItem(MILESTONE_KEY);
  },
}));