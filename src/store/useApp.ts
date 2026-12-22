import { create } from "zustand";
import { Lang, LANGS } from "../i18n";

interface AppState {
  lang: Lang;
  theme: "dark" | "light";
  soundOn: boolean;
  dailyGoal: number;
  filter: "all" | "todo" | "done";
  chartsOpen: boolean;
  roadmapId: string;
  setLang: (l: Lang) => void;
  toggleTheme: () => void;
  toggleSound: () => void;
  setDailyGoal: (n: number) => void;
  setFilter: (f: "all" | "todo" | "done") => void;
  toggleCharts: () => void;
  setRoadmapId: (id: string) => void;
  t: () => typeof LANGS[Lang];
}

export const useApp = create<AppState>((set, get) => ({
  lang: "en",
  theme: "dark",
  soundOn: true,
  dailyGoal: 3,
  filter: "all",
  chartsOpen: false,
  roadmapId: "main",

  setLang: (l) => {
    set({ lang: l });
    localStorage.setItem("jagwar_lang", l);
    document.documentElement.dir = l === "ar" ? "rtl" : "ltr";
  },

  toggleTheme: () => {
    const next = get().theme === "dark" ? "light" : "dark";
    set({ theme: next });
    localStorage.setItem("jagwar_theme", next);
    document.documentElement.setAttribute("data-theme", next);
  },

  toggleSound: () => {
    const next = !get().soundOn;
    set({ soundOn: next });
    localStorage.setItem("jagwar_sound", String(next));
  },

  setDailyGoal: (n) => {
    set({ dailyGoal: n });
    localStorage.setItem("jagwar_daily_goal", String(n));
  },

  setFilter: (f) => set({ filter: f }),

  toggleCharts: () => set((s) => ({ chartsOpen: !s.chartsOpen })),

  setRoadmapId: (id) => {
    set({ roadmapId: id });
    localStorage.setItem("jagwar_roadmap_id", id);
  },

  t: () => LANGS[get().lang],
}));