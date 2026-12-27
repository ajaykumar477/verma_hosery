"use client";

import { useEffect, useRef, type ReactNode } from "react";

// Page fade-in, a glowing scroll progress bar and a soft light that follows the mouse
export function PageEffects({ children }: { children: ReactNode }) {
  const bar = useRef<HTMLDivElement>(null);
  const light = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function scroll() {
      const room = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${room > 0 ? Math.min(1, window.scrollY / room) : 0})`;
    }
    function move(event: PointerEvent) {
      if (event.pointerType !== "mouse" || !light.current) return;
      light.current.style.opacity = "1";
      light.current.style.translate = `${event.clientX}px ${event.clientY}px`;
    }
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", scroll);
    window.addEventListener("pointermove", move);
    return () => {
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", scroll);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <>
      <style>{css}</style>
      <div className="fx-bar" ref={bar} aria-hidden="true" />
      <div className="fx-light" ref={light} aria-hidden="true" />
      <div className="fx-page">{children}</div>
    </>
  );
}

const css = `
.fx-bar { position: fixed; z-index: 60; top: 0; left: 0; width: 100%; height: 3px; pointer-events: none; transform: scaleX(0); transform-origin: left; background: linear-gradient(90deg, #e7c487, #e7c58b); box-shadow: 0 0 14px #e7c487; }
.fx-light { position: fixed; z-index: 30; top: -180px; left: -180px; width: 360px; height: 360px; border-radius: 50%; pointer-events: none; opacity: 0; background: radial-gradient(circle, rgba(231,196,135,.14), rgba(231,197,139,.07) 40%, transparent 70%); }
.fx-page { animation: fx-in .6s ease both; }
@keyframes fx-in { from { opacity: 0; } to { opacity: 1; } }
@media (prefers-reduced-motion: reduce) { .fx-light { display: none; } .fx-page { animation: none; } }
`;