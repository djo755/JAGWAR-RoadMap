import { useEffect, useState } from "react";
import type { RoadmapItem } from "../types";
import { useApp } from "../store/useApp";

interface Props {
  item: RoadmapItem;
  done: boolean;
  note: string;
  onToggle: (id: string) => void;
  onNote: (id: string, text: string) => void;
}

export default function ItemRow({ item, done, note, onToggle, onNote }: Props) {
  const lang = useApp((s) => s.lang);
  const tr = useApp((s) => s.t());
  const [open, setOpen] = useState(false);
  const [text, setText] = useState(note);

  useEffect(() => {
    setText(note);
  }, [note]);

  const label =
    typeof item.text === "string"
      ? item.text
      : (item.text[lang] || item.text["en"] || item.text["ar"] || "");

  const handleToggleNote = () => {
    setText(note);
    setOpen(!open);
  };

  return (
    <div className={`item-wrap ${done ? "done" : ""}`}>
      <div className={`item ${done ? "done" : ""}`}>
        <button type="button" className="checkbox" onClick={() => onToggle(item.id)}>
          {done && <span className="check">✓</span>}
        </button>
        <span className="item-id">{item.id}</span>
        <span className="item-text">{label}</span>

        <button
          type="button"
          className={`note-btn ${note ? "has" : ""}`}
          onClick={handleToggleNote}
          title={tr.notes}
        >📝</button>

        {item.link && (
          <a className="item-link" href={item.link} target="_blank" rel="noreferrer">
            open ↗
          </a>
        )}
      </div>

      {open && (
        <div className="note-panel">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={tr.notePlaceholder}
            rows={3}
          />
          <div className="note-actions">
            <button
              type="button"
              onClick={() => {
                onNote(item.id, text);
                setOpen(false);
              }}
            >
              {tr.save}
            </button>
            <button
              type="button"
              onClick={() => {
                setText(note);
                setOpen(false);
              }}
            >
              {tr.cancel}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}