"use client";

// Scroll-driven showcase of the three.js globe. The section is four viewports
// tall; the globe stays pinned while scroll position runs its progress from
// 0 to 1, exactly as it did in the old hero. "Play" runs the same 0→1 on a
// timer instead of scroll — the mode a screen recorder would capture for an
// ad cut.

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

// three.js lands in its own chunk and never runs on the server.
const Globe = dynamic(() => import("../../preview-brutalism/Globe"), { ssr: false });

const PLAY_MS = 7000;

function stageLabel(p: number) {
  if (p < 0.22) return "01 · глобусът влиза";
  if (p < 0.46) return "02 · България";
  if (p < 0.6) return "03 · САЩ";
  if (p < 0.95) return "04 · маршрутът се чертае";
  return "05 · готово";
}

export default function GlobeDemo() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [playing, setPlaying] = useState(false);
  // After a timed play the globe holds its finished frame until the next
  // scroll, instead of snapping back to wherever the page is scrolled.
  const holdRef = useRef(false);

  // Scroll → progress, unless the timed play is running.
  useEffect(() => {
    if (playing) return;
    const onScroll = () => {
      holdRef.current = false;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const span = el.offsetHeight - window.innerHeight;
      const p = span > 0 ? -rect.top / span : 0;
      setProgress(Math.max(0, Math.min(1, p)));
    };
    if (!holdRef.current) onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [playing]);

  // Timed 0→1 run, the same sequence without scrolling.
  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    const start = performance.now();
    const step = (now: number) => {
      const p = Math.min(1, (now - start) / PLAY_MS);
      setProgress(p);
      if (p < 1) raf = requestAnimationFrame(step);
      else {
        holdRef.current = true;
        setPlaying(false);
      }
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  return (
    <main className="bg-[#0d0d0d] text-[#f4f4f4]">
      <div ref={sectionRef} className="relative h-[400vh]">
        <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
          <Globe progress={progress} className="absolute inset-0" />

          <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-4 p-5 md:p-8">
            <div className="flex flex-col gap-1">
              <p className="text-xs font-bold uppercase tracking-[0.3em] opacity-60">VEKTO · lab</p>
              <p className="text-sm opacity-80">Three.js глобус · превърти надолу</p>
            </div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] tabular-nums opacity-80">
              {Math.round(progress * 100)}%
            </p>
          </div>

          <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-5 md:p-8">
            <p className="text-lg font-bold md:text-2xl">{stageLabel(progress)}</p>
            <button
              type="button"
              onClick={() => {
                setProgress(0);
                setPlaying(true);
              }}
              disabled={playing}
              className="border-2 border-[#b4b4b4] px-5 py-3 text-xs font-bold uppercase tracking-[0.2em] transition-colors hover:bg-[#f4f4f4] hover:text-[#0d0d0d] disabled:opacity-40"
            >
              {playing ? "върви…" : "Пусни като видео (7 сек)"}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
