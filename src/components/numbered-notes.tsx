import type React from "react";
import { createContext, useContext, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";

export type Note = {
  /** Short title shown in bold at the top of the popover. */
  label: string;
  /** Popover body; put external links here. */
  content: React.ReactNode;
};

const NoteContext = createContext<Note[]>([]);

/** Wraps a block of text so the <NumberedNote>s inside it can find their notes. */
export const NumberedNotes: React.FC<{ notes: Note[]; children: React.ReactNode }> = ({
  notes,
  children,
}) => <NoteContext.Provider value={notes}>{children}</NoteContext.Provider>;

const POPOVER_WIDTH = 360;
const MARGIN = 8;

/**
 * Superscript marker. Hovering shows the footnote in a small popover;
 * clicking pins it open (so links inside can be clicked, and it works on touch).
 */
export const NumberedNote: React.FC<{ n: number }> = ({ n }) => {
  const note = useContext(NoteContext)[n - 1];
  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [pos, setPos] = useState({ top: 0, left: 0, width: POPOVER_WIDTH });
  const markerRef = useRef<HTMLAnchorElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const id = useId();

  const place = () => {
    const rect = markerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const width = Math.min(POPOVER_WIDTH, window.innerWidth - MARGIN * 2);
    const centered = rect.left + rect.width / 2 - width / 2;
    const left = Math.min(Math.max(MARGIN, centered), window.innerWidth - width - MARGIN);
    setPos({ top: rect.bottom + window.scrollY + 6, left: left + window.scrollX, width });
  };

  const show = () => {
    window.clearTimeout(closeTimer.current);
    place();
    setOpen(true);
  };

  const hideSoon = () => {
    if (pinned) return;
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(false), 150);
  };

  const close = () => {
    setPinned(false);
    setOpen(false);
  };

  // When pinned, close on outside click or Escape.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      const t = e.target as Node;
      if (!markerRef.current?.contains(t) && !popoverRef.current?.contains(t)) close();
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    const onResize = () => place();
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  if (!note) return null;

  return (
    <>
      <sup className="ml-px">
        <a
          ref={markerRef}
          href={`#${id}`}
          aria-expanded={open}
          aria-controls={id}
          aria-label={`Note ${n}: ${note.label}`}
          onMouseEnter={show}
          onMouseLeave={hideSoon}
          onFocus={show}
          onBlur={hideSoon}
          onClick={(e) => {
            e.preventDefault();
            if (pinned) {
              close();
            } else {
              show();
              setPinned(true);
            }
          }}
          className={`no-underline px-0.5 rounded ${
            open ? "text-black bg-(--light-gold)" : "text-white/80 hover:text-white"
          }`}
        >
          {n}
        </a>
      </sup>
      {open &&
        createPortal(
          <div
            ref={popoverRef}
            id={id}
            role="note"
            onMouseEnter={show}
            onMouseLeave={hideSoon}
            style={{ position: "absolute", top: pos.top, left: pos.left, width: pos.width }}
            className="z-50 p-3 rounded-lg border border-black/20 bg-(--white) shadow-md text-xs text-black/80 leading-relaxed"
          >
            <div className="font-medium text-black mb-1">{note.label}</div>
            {note.content}
          </div>,
          document.body,
        )}
    </>
  );
};
