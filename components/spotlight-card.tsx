"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";

export function SpotlightCard({
  children,
  className = "",
  tone = "light",
}: {
  children: ReactNode;
  className?: string;
  tone?: "light" | "dark";
}) {
  const ref = useRef<HTMLDivElement>(null);

  function handleMouseMove(event: MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
  }

  const spotlight =
    tone === "dark"
      ? "before:bg-[radial-gradient(420px_circle_at_var(--mx,-200px)_var(--my,-200px),rgba(99,132,255,0.22),transparent_65%)]"
      : "before:bg-[radial-gradient(420px_circle_at_var(--mx,-200px)_var(--my,-200px),rgba(37,65,232,0.09),transparent_65%)]";

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      className={`group/spot relative overflow-hidden before:pointer-events-none before:absolute before:inset-0 before:opacity-0 before:transition-opacity before:duration-300 hover:before:opacity-100 ${spotlight} ${className}`}
    >
      {children}
    </div>
  );
}
