import { useApp } from "../store/useApp";
import { LANG_NAMES, Lang } from "../i18n";

interface Props {
  title: string;
  subtitle: string;
  done: number;
  total: number;
  pct: number;
  streak: number;
  todayDone: number;
  goal: number;
  query: string;
  onQuery: (v: string) => void;
  filter: "all" | "todo" | "done";
  onFilter: (f: "all" | "todo" | "done") => void;
  onReset: () => void;
  onCharts: () => void;
  chartsOpen: boolean;
  roadmapId: string;
  onRoadmapChange: (id: string) => void;
}
export default function Header({
  title, subtitle, done, total, pct, streak, todayDone, goal, query,
  onQuery, filter, onFilter, onReset, onCharts, chartsOpen,
  roadmapId, onRoadmapChange
}: Props) {
  const lang = useApp((s) => s.lang);
  const setLang = useApp((s) => s.setLang);
  const toggleTheme = useApp((s) => s.toggleTheme);
  const theme = useApp((s) => s.theme);
  const tr = useApp((s) => s.t());

  return (
    <header className="header">
      <div className="titlebar">
        <div className="brand">
          <img src="./icon.ico" alt="J" className="brand-mark-img" />
          <div className="brand-text">
            <h1>{title}</h1>
            <p>{subtitle}</p>
          </div>
        </div>

        <div className="titlebar-tools">
          <select
            className="lang-select"
            value={lang}
            onChange={(e) => setLang(e.target.value as Lang)}
          >
            {Object.entries(LANG_NAMES).map(([code, name]) => (
              <option key={code} value={code}>{name}</option>
            ))}
          </select>

          <button type="button" className="win-btn" onClick={toggleTheme} title="theme">
            {theme === "dark" ? "☀" : "☾"}
          </button>

          <div className="window-controls">
            <button type="button" className="win-btn" onClick={() => (window as any).api.minimize()}>—</button>
            <button type="button" className="win-btn" onClick={() => (window as any).api.maximize()}>▢</button>
            <button type="button" className="win-btn close" onClick={() => (window as any).api.close()}>✕</button>
          </div>
        </div>
      </div>

      <div className="header-main">
        <div className="progress-info">
          <div className="progress-numbers">
            <span className="stat-num">{done}</span>
            <span className="stat-sep">/</span>
            <span className="stat-total">{total}</span>
            <span className="stat-pct">{pct.toFixed(1)}%</span>
          </div>

          <div className="streak" title={tr.streak}>
            <span className="flame">🔥</span>
            <span className="streak-num">{streak}</span>
          </div>
        </div>

        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${pct}%` }} />
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-label">{tr.completed}</span>
            <span className="stat-value">{done}</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">{tr.remaining}</span>
            <span className="stat-value">{total - done}</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">{tr.daily}</span>
            <span className="stat-value">{todayDone}/{goal}</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">{tr.streak}</span>
            <span className="stat-value">{streak}d</span>
          </div>
        </div>

        <div className="header-tools">
          <div className="search">
            <input
              type="text"
              placeholder={tr.search}
              value={query}
              onChange={(e) => onQuery(e.target.value)}
            />
          </div>

          <div className="filters">
            <button
              type="button"
              className={`filter-btn ${filter === "all" ? "active" : ""}`}
              onClick={() => onFilter("all")}
            >{tr.filterAll}</button>
            <button
              type="button"
              className={`filter-btn ${filter === "todo" ? "active" : ""}`}
              onClick={() => onFilter("todo")}
            >{tr.filterTodo}</button>
            <button
              type="button"
              className={`filter-btn ${filter === "done" ? "active" : ""}`}
              onClick={() => onFilter("done")}
            >{tr.filterDone}</button>
          </div>

          <button
            type="button"
            className={`tool-btn ${chartsOpen ? "active" : ""}`}
            onClick={onCharts}
          >
            {chartsOpen ? "✕ " : ""}{tr.charts}
          </button>

          <button type="button" className="tool-btn danger" onClick={onReset}>
            {tr.reset}
          </button>
        </div>
      </div>
    </header>
  );
}