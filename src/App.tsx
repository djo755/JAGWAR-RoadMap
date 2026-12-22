import { useEffect, useMemo, useState } from "react";
import { ROADMAPS } from "./data/roadmaps";
import type { Roadmap } from "./types";
import Header from "./components/Header";
import PhaseCard from "./components/PhaseCard";
import Charts from "./components/Charts";
import { useProgress } from "./store/useProgress";
import { useApp } from "./store/useApp";

export default function App() {
  const { progress, notes, daily, toggle, setNote, load, streak, reset } = useProgress();

  const theme = useApp((s) => s.theme);
  const chartsOpen = useApp((s) => s.chartsOpen);
  const filter = useApp((s) => s.filter);
  const setFilter = useApp((s) => s.setFilter);
  const toggleCharts = useApp((s) => s.toggleCharts);
  const lang = useApp((s) => s.lang);
  const tr = useApp((s) => s.t());
  const roadmapId = useApp((s) => s.roadmapId);
  const setRoadmapId = useApp((s) => s.setRoadmapId);

  const [query, setQuery] = useState("");
  const [roadmap, setRoadmap] = useState<Roadmap>(ROADMAPS.main.data as Roadmap);
  const [loading, setLoading] = useState(true);

useEffect(() => {
  (async () => {
    try {
      // 1) أظهر النافذة **قبل** loading (باش loading يبان)
      (window as any).api.showWindow();

      // 2) حمّل البيانات
      await load();
      const savedLang = localStorage.getItem("jagwar_lang") as any;
      if (savedLang) useApp.getState().setLang(savedLang);
      const savedTheme = localStorage.getItem("jagwar_theme") as any;
      if (savedTheme) document.documentElement.setAttribute("data-theme", savedTheme);
      const savedRoadmap = localStorage.getItem("jagwar_roadmap_id");
      if (savedRoadmap && ROADMAPS[savedRoadmap]) {
        setRoadmapId(savedRoadmap);
        setRoadmap(ROADMAPS[savedRoadmap].data as Roadmap);
      }

      // 3) loading يبان 3 ثواني (النافذة ظاهرة، والـ loading يبان)
      await new Promise((r) => setTimeout(r, 3000));

      // 4) خلي التطبيق
      setLoading(false);
    } catch (err) {
      console.error("[JAGWAR] boot error:", err);
      setLoading(false);
    }
  })();
}, []);

  useEffect(() => {
    if (ROADMAPS[roadmapId]) {
      setRoadmap(ROADMAPS[roadmapId].data as Roadmap);
    }
  }, [roadmapId]);

  useEffect(() => {
    const url = localStorage.getItem("jagwar_roadmap_url");
    if (!url) return;
    (window as any).api.fetchRoadmap(url).then((remote: any) => {
      if (remote && remote.phases) setRoadmap(remote);
    });
  }, []);

  void lang;

  const getText = (t: string | Record<string, string>) =>
    typeof t === "string" ? t : (t[lang] || t["en"] || t["ar"] || "");

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return roadmap.phases
      .map((p) => ({
        ...p,
        items: p.items.filter((it) => {
          const label = getText(it.text).toLowerCase();
          if (q && !label.includes(q) && !it.id.toLowerCase().includes(q)) return false;
          if (filter === "todo" && progress[it.id]) return false;
          if (filter === "done" && !progress[it.id]) return false;
          return true;
        }),
      }))
      .filter((p) => p.items.length > 0);
  }, [query, filter, progress, lang, roadmap]);

  const total = roadmap.phases.reduce((a, p) => a + p.items.length, 0);
  const done = roadmap.phases.reduce(
    (a, p) => a + p.items.filter((it) => progress[it.id]).length,
    0
  );
  const pct = total ? (done / total) * 100 : 0;

  const today = new Date().toDateString();
  const todayDone = daily[today] || 0;
  const goal = Number(localStorage.getItem("jagwar_daily_goal") || 3);

  const handleReset = () => {
    if (confirm(tr.confirmReset)) reset();
  };

  if (loading) {
  return (
    <div className="loading-screen">
      <img src="./icon.ico" alt="JAGWAR" className="loading-logo-img" />
      <div className="loading-text">JAGWAR</div>
      <div className="loading-bar">
        <div className="loading-fill" />
      </div>
    </div>
  );
}

  return (
    <div className="app" data-theme={theme}>
      <Header
        title="JAGWAR"
        subtitle={tr.subtitle}
        done={done}
        total={total}
        pct={pct}
        streak={streak}
        todayDone={todayDone}
        goal={goal}
        query={query}
        onQuery={setQuery}
        filter={filter}
        onFilter={setFilter}
        onReset={handleReset}
        onCharts={toggleCharts}
        chartsOpen={chartsOpen}
        roadmapId={roadmapId}
        onRoadmapChange={setRoadmapId}
      />
      {chartsOpen && <Charts progress={progress} total={total} />}
      <main className="scroll">
        {filtered.map((p) => (
          <PhaseCard
            key={
              typeof p.name === "string"
                ? p.name
                : p.name[lang] || p.name["en"] || p.name["ar"] || ""
            }
            phase={p}
            progress={progress}
            notes={notes}
            onToggle={toggle}
            onNote={setNote}
          />
        ))}
      </main>
    </div>
  );
}