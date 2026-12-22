import { useState } from "react";
import type { Phase } from "../types";
import ItemRow from "./ItemRow";
import { useApp } from "../store/useApp";

interface Props {
  phase: Phase;
  progress: Record<string, boolean>;
  notes: Record<string, string>;
  onToggle: (id: string) => void;
  onNote: (id: string, text: string) => void;
}

export default function PhaseCard({ phase, progress, notes, onToggle, onNote }: Props) {
  const lang = useApp((s) => s.lang);
  const tr = useApp((s) => s.t());
  const [localQuery, setLocalQuery] = useState("");
  const [collapsed, setCollapsed] = useState(false);

  const phaseName =
    typeof phase.name === "string"
      ? phase.name
      : (phase.name[lang] || phase.name["en"] || phase.name["ar"] || "");

  const items = phase.items.filter((it) => {
    if (!localQuery.trim()) return true;
    const q = localQuery.toLowerCase();
    const label =
      typeof it.text === "string"
        ? it.text
        : (it.text[lang] || it.text["en"] || it.text["ar"] || "");
    return label.toLowerCase().includes(q) || it.id.toLowerCase().includes(q);
  });

  const done = phase.items.filter((it) => progress[it.id]).length;
  const total = phase.items.length;

  return (
    <section className="phase">
      <div className="phase-head">
        <button type="button" className="collapse-btn" onClick={() => setCollapsed(!collapsed)}>
          {collapsed ? "▸" : "▾"}
        </button>
        <h2>{phaseName}</h2>
        <input
          className="phase-search"
          placeholder={tr.searchPhase}
          value={localQuery}
          onChange={(e) => setLocalQuery(e.target.value)}
        />
        <span className="phase-count">{done}/{total}</span>
      </div>
      {!collapsed && (
        <div className="phase-body">
          {items.map((it) => (
            <ItemRow
              key={it.id}
              item={it}
              done={!!progress[it.id]}
              note={notes[it.id] || ""}
              onToggle={onToggle}
              onNote={onNote}
            />
          ))}
        </div>
      )}
    </section>
  );
}