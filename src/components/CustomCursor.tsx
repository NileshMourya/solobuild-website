"use client";

import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState("");

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || reduced) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time client capability check, not a render loop
    setEnabled(true);

    const move = (e: PointerEvent) => {
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      }
      const target = e.target as HTMLElement;
      const magnetic = target.closest<HTMLElement>("[data-cursor]");
      setLabel(magnetic?.dataset.cursor ?? "");
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={dotRef}
      className="cursor-dot flex items-center justify-center"
      style={{
        width: label ? 72 : 22,
        height: label ? 72 : 22,
        background: label ? "rgba(233,234,238,0.95)" : "transparent",
      }}
      aria-hidden="true"
    >
      {label && (
        <span className="font-mono text-[10px] uppercase tracking-wider text-bg">{label}</span>
      )}
    </div>
  );
}
