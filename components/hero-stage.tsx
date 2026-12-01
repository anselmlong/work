"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, type CSSProperties, type MouseEvent } from "react";
import type { Flagship } from "@/lib/projects";
import { ArrowIcon } from "./icons";
import { WhatsAppButton } from "./site-chrome";

function InteractiveCanvas({
  containerRef,
}: {
  containerRef: React.RefObject<HTMLElement | null>;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;

    const pointer = { x: 0.65, y: 0.32, tx: 0.65, ty: 0.32, active: false };

    function resize() {
      if (!canvas || !container) return;
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function onPointerMove(event: PointerEvent) {
      if (!container) return;
      const rect = container.getBoundingClientRect();
      pointer.tx = (event.clientX - rect.left) / Math.max(1, rect.width);
      pointer.ty = (event.clientY - rect.top) / Math.max(1, rect.height);
      pointer.active = true;
    }

    function onPointerLeave() {
      pointer.active = false;
    }

    resize();
    window.addEventListener("resize", resize);
    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerleave", onPointerLeave);

    const start = performance.now();

    function draw(now: number) {
      if (!ctx) return;
      const elapsed = (now - start) * 0.001;

      if (!pointer.active) {
        pointer.tx = 0.52 + Math.cos(elapsed * 0.38) * 0.22;
        pointer.ty = 0.34 + Math.sin(elapsed * 0.27) * 0.14;
      }

      pointer.x += (pointer.tx - pointer.x) * (reducedMotion ? 1 : 0.085);
      pointer.y += (pointer.ty - pointer.y) * (reducedMotion ? 1 : 0.085);

      const px = pointer.x * width;
      const py = pointer.y * height;

      ctx.clearRect(0, 0, width, height);

      // Ambient studio spotlight following cursor
      const glow = ctx.createRadialGradient(px, py, 0, px, py, Math.max(360, width * 0.42));
      glow.addColorStop(0, "rgba(63, 98, 255, 0.28)");
      glow.addColorStop(0.45, "rgba(37, 65, 232, 0.10)");
      glow.addColorStop(1, "rgba(11, 13, 19, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Interactive vector dot-and-beam field
      const spacing = width < 640 ? 46 : 56;
      const influenceRadius = width < 640 ? 170 : 250;
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      const offsetX = (width - (cols - 1) * spacing) * 0.5;
      const offsetY = (height - (rows - 1) * spacing) * 0.5;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const bx = offsetX + c * spacing;
          const by = offsetY + r * spacing;
          const dx = px - bx;
          const dy = py - by;
          const dist = Math.hypot(dx, dy);

          if (dist < influenceRadius) {
            const strength = 1 - dist / influenceRadius;
            const eased = strength * strength;
            const pull = eased * 11;
            const nx = bx + (dx / Math.max(1, dist)) * pull;
            const ny = by + (dy / Math.max(1, dist)) * pull;

            // Delicate advocate ray pointing toward the cursor
            if (eased > 0.14) {
              ctx.beginPath();
              ctx.moveTo(nx, ny);
              ctx.lineTo(nx + (dx / Math.max(1, dist)) * (10 * eased), ny + (dy / Math.max(1, dist)) * (10 * eased));
              ctx.strokeStyle = `rgba(147, 174, 255, ${0.15 + eased * 0.5})`;
              ctx.lineWidth = 1;
              ctx.stroke();
            }

            ctx.beginPath();
            ctx.arc(nx, ny, 1.3 + eased * 2.1, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(182, 200, 255, ${0.22 + eased * 0.72})`;
            ctx.fill();
          } else {
            ctx.beginPath();
            ctx.arc(bx, by, 1.05, 0, Math.PI * 2);
            ctx.fillStyle = "rgba(255, 255, 255, 0.11)";
            ctx.fill();
          }
        }
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    }

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [containerRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}

function TiltFrame({ project, index }: { project: Flagship; index: number }) {
  const cardRef = useRef<HTMLAnchorElement>(null);

  function handleMove(event: MouseEvent<HTMLAnchorElement>) {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    const rx = (0.5 - y) * 7;
    const ry = (x - 0.5) * 9;
    el.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
    el.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
    el.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`);
    el.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
  }

  function handleLeave() {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  }

  return (
    <li
      className="rise w-[84%] shrink-0 snap-start md:w-auto"
      style={{ "--i": 3 + index, perspective: "1000px" } as CSSProperties}
    >
      <Link
        ref={cardRef}
        href={`/work/${project.slug}`}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{
          transform: "rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))",
        }}
        className="group relative block rounded-2xl border border-white/12 bg-white/[0.04] p-2.5 backdrop-blur-md transition-[transform,border-color,background-color] duration-200 ease-out hover:border-cobalt-wash/50 hover:bg-white/[0.07]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(280px circle at var(--gx, 50%) var(--gy, 50%), rgba(138, 168, 255, 0.22), transparent 65%)",
          }}
        />
        <div className="overflow-hidden rounded-xl border border-white/10 bg-[#141824]">
          <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-3 py-2">
            <span className="flex items-center gap-1.5" aria-hidden="true">
              <span className="size-2 rounded-full bg-white/20" />
              <span className="size-2 rounded-full bg-white/20" />
              <span className="size-2 rounded-full bg-white/20" />
            </span>
            <span className="truncate text-xs tracking-wide text-white/55">{project.host}</span>
            <span className="w-8" aria-hidden="true" />
          </div>
          <Image
            src={project.image}
            alt={project.alt}
            width={1600}
            height={1000}
            loading="eager"
            fetchPriority={index === 0 ? "high" : "auto"}
            sizes="(min-width: 768px) 30vw, 84vw"
            className="aspect-[16/10] h-auto w-full object-cover object-top transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.03]"
          />
        </div>
        <div className="mt-3 flex items-center justify-between gap-3 px-1.5 pb-1">
          <span className="text-base font-medium text-white">{project.name}</span>
          <span className="inline-flex items-center gap-1.5 text-sm text-white/65 transition-colors group-hover:text-cobalt-wash">
            Case study
            <ArrowIcon />
          </span>
        </div>
      </Link>
    </li>
  );
}

export function HeroStage({ flagships }: { flagships: readonly Flagship[] }) {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="on-dark relative overflow-hidden bg-obsidian text-white"
    >
      <InteractiveCanvas containerRef={sectionRef} />

      <div className="relative z-10 mx-auto max-w-[84rem] px-4 pt-14 pb-20 sm:px-8 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28">
        <div className="max-w-[60rem]">
          <div
            className="rise inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-sm text-white/85 backdrop-blur-sm"
            style={{ "--i": 0 } as CSSProperties}
          >
            <span className="relative flex size-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#6d8dff] opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-[#6d8dff]" />
            </span>
            Advocata Studios, Singapore
          </div>

          <h1
            id="hero-title"
            className="rise display mt-7 text-[3.1rem] leading-[0.98] text-white sm:text-[4.6rem] lg:text-[5.75rem]"
            style={{ "--i": 1 } as CSSProperties}
          >
            We build websites &amp; AI that{" "}
            <span className="bg-gradient-to-r from-[#8ea7ff] via-[#c7d4ff] to-white bg-clip-text text-transparent">
              advocate for your brand.
            </span>
          </h1>

          <p
            className="rise mt-7 max-w-[54ch] text-[1.2rem] leading-relaxed text-white/75 sm:text-[1.35rem]"
            style={{ "--i": 2 } as CSSProperties}
          >
            Websites, WhatsApp &amp; Telegram bots, and AI assistants for Singapore small
            businesses and churches. Built fast, hosted and cared for every month so you never
            worry about the tech.
          </p>

          <div
            className="rise mt-9 flex flex-wrap items-center gap-4"
            style={{ "--i": 3 } as CSSProperties}
          >
            <Link
              href="/inquire"
              className="inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-cobalt px-7 text-lg font-medium text-white shadow-[0_12px_36px_-10px_rgba(37,65,232,0.85)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#3150ff]"
            >
              Start a project
              <ArrowIcon />
            </Link>
            <WhatsAppButton label="Message on WhatsApp" size="lg" tone="outline-dark" />
            <Link
              href="#demo"
              className="inline-flex min-h-12 items-center gap-2 px-2 text-base font-medium text-white/80 underline decoration-white/30 transition-colors hover:text-white hover:decoration-white"
            >
              Try the live AI demo
              <ArrowIcon />
            </Link>
          </div>

          <div
            className="rise mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/12 pt-6 text-sm text-white/60 sm:text-base"
            style={{ "--i": 4 } as CSSProperties}
          >
            <span>Run directly by Anselm Long</span>
            <span aria-hidden="true" className="hidden text-white/25 sm:inline">
              /
            </span>
            <span>Engineering experience at Visa and Open Government Products (GovTech)</span>
          </div>
        </div>

        <ul
          aria-label="Featured live work"
          className="mt-16 flex snap-x snap-mandatory scroll-px-4 gap-5 overflow-x-auto pb-4 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible"
        >
          {flagships.map((project, i) => (
            <TiltFrame key={project.slug} project={project} index={i} />
          ))}
        </ul>
      </div>
    </section>
  );
}
