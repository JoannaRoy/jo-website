import type React from "react";
import { useRef, useState } from "react";

/** One colour for every sparkle. */
const COLOR = "var(--sunflower-gold)";
/** Minimum time between sparkle bursts while the mouse moves (higher = fewer). */
const SPAWN_EVERY_MS = 5;
const SPARKLES_PER_SPAWN = 1;
const LIFETIME_MS = 10000;

type Sparkle = { id: number; x: number; y: number; size: number; drift: number };

const rand = (min: number, max: number) => Math.random() * (max - min) + min;

/** Easter egg: a faint trail of sparkles follows the mouse across its text. */
export const SparkleText: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);
  const lastSpawn = useRef(0);
  const nextId = useRef(0);

  const onMouseMove = (e: React.MouseEvent<HTMLSpanElement>) => {
    const now = performance.now();
    if (now - lastSpawn.current < SPAWN_EVERY_MS) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    lastSpawn.current = now;

    const rect = e.currentTarget.getBoundingClientRect();
    const spawned: Sparkle[] = Array.from({ length: SPARKLES_PER_SPAWN }, () => ({
      id: nextId.current++,
      x: e.clientX - rect.left + rand(-8, 8),
      y: e.clientY - rect.top + rand(-8, 8),
      size: rand(5, 11),
      drift: rand(-10, 10),
    }));
    setSparkles((prev) => [...prev, ...spawned]);
    window.setTimeout(
      () => setSparkles((prev) => prev.filter((p) => !spawned.some((s) => s.id === p.id))),
      LIFETIME_MS,
    );
  };

  return (
    <span className="sparkle-text" onMouseMove={onMouseMove}>
      {sparkles.map((s) => (
        <svg
          key={s.id}
          className="sparkle"
          aria-hidden="true"
          width={s.size}
          height={s.size}
          viewBox="0 0 160 160"
          style={{ left: s.x, top: s.y, "--sparkle-drift": `${s.drift}px` } as React.CSSProperties}
        >
          <path
            fill={COLOR}
            d="M80 0C80 0 84.2846 41.2925 101.496 58.504C118.707 75.7154 160 80 160 80C160 80 118.707 84.2846 101.496 101.496C84.2846 118.707 80 160 80 160C80 160 75.7154 118.707 58.504 101.496C41.2925 84.2846 0 80 0 80C0 80 41.2925 75.7154 58.504 58.504C75.7154 41.2925 80 0 80 0Z"
          />
        </svg>
      ))}
      <span className="relative">{children}</span>
    </span>
  );
};
