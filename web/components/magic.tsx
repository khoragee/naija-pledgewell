"use client";

// Small, dependency-free versions of Magic UI patterns: shimmer button,
// shiny badge text, border beam, marquee, dot pattern, number ticker, bento.

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

export function cn(...c: (string | false | null | undefined)[]) {
  return c.filter(Boolean).join(" ");
}

export function ShimmerButton({
  href,
  onClick,
  children,
  className,
  disabled,
}: {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
}) {
  const inner = (
    <>
      <span className="absolute inset-0 -z-30 overflow-visible blur-[2px] [container-type:size]">
        <span className="absolute inset-0 h-[100cqh] animate-shimmer-slide [aspect-ratio:1] [border-radius:0] [mask:none]">
          <span className="absolute -inset-full w-auto rotate-0 animate-spin-around [background:conic-gradient(from_calc(270deg-(var(--spread)*0.5)),transparent_0,rgba(255,255,255,0.9)_var(--spread),transparent_var(--spread))] [translate:0_0]" />
        </span>
      </span>
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      <span className="absolute inset-0 rounded-[inherit] shadow-[inset_0_-8px_10px_#ffffff1f] transition group-hover:shadow-[inset_0_-6px_10px_#ffffff3f]" />
      <span className="absolute -z-20 rounded-[inherit] [background:var(--bg)] [inset:var(--cut)]" />
    </>
  );
  const cls = cn(
    "group relative z-0 inline-flex cursor-pointer items-center justify-center overflow-hidden whitespace-nowrap rounded-full border border-white/10 px-6 py-3 text-sm font-medium text-white [background:var(--shimmer-bg)] transition-transform duration-300 active:tranneutral-y-px disabled:cursor-not-allowed disabled:opacity-60",
    className,
  );
  const style = {
    "--spread": "90deg",
    "--speed": "3s",
    "--cut": "0.08em",
    "--bg": "#064e3b",
    "--shimmer-bg": "#047857",
  } as React.CSSProperties;
  if (href) {
    return (
      <Link href={href} className={cls} style={style}>
        {inner}
      </Link>
    );
  }
  return (
    <button type="button" onClick={onClick} disabled={disabled} className={cls} style={style}>
      {inner}
    </button>
  );
}

export function ShinyBadge({ children, href }: { children: React.ReactNode; href?: string }) {
  const body = (
    <span className="group inline-flex items-center rounded-full border border-neutral-200 bg-neutral-50 px-1 py-1 text-sm transition hover:bg-neutral-100">
      <span className="rounded-full bg-brand-700 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-white">Live</span>
      <span
        className="mx-2 animate-shiny-text bg-clip-text bg-no-repeat text-neutral-600 [background-size:var(--shiny-width)_100%] [background-position:0_0] [transition:background-position_1s_cubic-bezier(.6,.6,0,1)_infinite] bg-gradient-to-r from-transparent via-black/80 via-50% to-transparent"
        style={{ "--shiny-width": "100px" } as React.CSSProperties}
      >
        {children}
      </span>
      <span className="mr-1 text-neutral-400 transition group-hover:tranneutral-x-0.5">→</span>
    </span>
  );
  return href ? <Link href={href}>{body}</Link> : body;
}

export function BorderBeam({ size = 220, duration = 9, delay = 0 }: { size?: number; duration?: number; delay?: number }) {
  return (
    <div className="pointer-events-none absolute inset-0 rounded-[inherit] border border-transparent [mask-clip:padding-box,border-box] [mask-composite:intersect] [mask-image:linear-gradient(transparent,transparent),linear-gradient(#000,#000)]">
      <div
        className="absolute aspect-square animate-border-beam bg-gradient-to-l from-brand-500 via-emerald-300 to-transparent"
        style={
          {
            width: size,
            offsetPath: `rect(0 auto auto 0 round ${size}px)`,
            "--duration": duration,
            animationDelay: `-${delay}s`,
          } as React.CSSProperties
        }
      />
    </div>
  );
}

export function Marquee({ children, duration = 40, className }: { children: React.ReactNode; duration?: number; className?: string }) {
  return (
    <div
      className={cn("group flex overflow-hidden [--gap:2.5rem] [gap:var(--gap)] [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]", className)}
      style={{ "--duration": `${duration}s` } as React.CSSProperties}
    >
      {[0, 1].map((i) => (
        <div key={i} aria-hidden={i === 1} className="flex shrink-0 animate-marquee items-center justify-around [gap:var(--gap)] group-hover:[animation-play-state:paused]">
          {children}
        </div>
      ))}
    </div>
  );
}

export function DotPattern({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg aria-hidden className={cn("pointer-events-none absolute inset-0 h-full w-full fill-neutral-300/70", className)}>
      <defs>
        <pattern id={id} width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

export function NumberTicker({ value, decimals = 0, suffix = "" }: { value: number; decimals?: number; suffix?: string }) {
  const [shown, setShown] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const from = 0;
    const dur = 1100;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setShown(from + (value - from) * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return (
    <span ref={ref} className="tabular-nums">
      {shown.toLocaleString("en-NG", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}
      {suffix}
    </span>
  );
}

export function BentoCard({
  className,
  title,
  body,
  code,
  icon,
  children,
}: {
  className?: string;
  title: string;
  body: string;
  code?: string;
  icon?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-neutral-200 bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition duration-300 hover:-tranneutral-y-0.5 hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)]",
        className,
      )}
    >
      {children}
      <div className="relative z-10">
        {icon && <div className="mb-4 grid h-10 w-10 place-items-center rounded-xl border border-neutral-200 bg-neutral-50 text-brand-700">{icon}</div>}
        <h3 className="text-base font-semibold tracking-tight text-neutral-950">{title}</h3>
        <p className="mt-2 text-sm leading-6 text-neutral-600">{body}</p>
      </div>
      {code && (
        <span className="relative z-10 mt-5 inline-flex w-fit rounded-md border border-neutral-200 bg-neutral-50 px-2 py-0.5 font-mono text-[11px] text-neutral-500">
          {code}
        </span>
      )}
    </div>
  );
}

export function Section({ id, className, children }: { id?: string; className?: string; children: React.ReactNode }) {
  return (
    <section id={id} className={cn("relative py-20 md:py-28", className)}>
      <div className="container-page">{children}</div>
    </section>
  );
}

export function SectionHead({ eyebrow, title, lead, center = true }: { eyebrow: string; title: string; lead?: string; center?: boolean }) {
  return (
    <div className={cn("max-w-2xl", center && "mx-auto text-center")}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="h-section mt-3">{title}</h2>
      {lead && <p className="lead mt-4">{lead}</p>}
    </div>
  );
}

export function PageHeader({ eyebrow, title, lead, children }: { eyebrow: string; title: string; lead?: string; children?: React.ReactNode }) {
  return (
    <div className="relative -mt-16 overflow-hidden border-b border-neutral-200 bg-neutral-50/60 pt-16">
      <DotPattern className="[mask-image:linear-gradient(to_bottom,#000,transparent)] opacity-60" />
      <div className="container-page relative flex flex-col gap-6 py-12 md:flex-row md:items-end md:justify-between md:py-14">
        <div className="max-w-2xl">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tighter text-neutral-950 md:text-5xl">{title}</h1>
          {lead && <p className="lead mt-3">{lead}</p>}
        </div>
        {children}
      </div>
    </div>
  );
}
