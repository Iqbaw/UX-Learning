import React from "react";

type RevealKind = "up" | "left" | "wipe" | "pop";

export function Card({
  children,
  className = "",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <div id={id} className={`card ${className}`}>
      {children}
    </div>
  );
}

/** Muncul saat digulir. `i` mengatur urutan kemunculan dalam satu grup. */
export function Reveal({
  children,
  i = 0,
  kind = "up",
  className = "",
}: {
  children: React.ReactNode;
  i?: number;
  kind?: RevealKind;
  className?: string;
}) {
  return (
    <div data-r={kind} className={className} style={{ "--i": i } as React.CSSProperties}>
      {children}
    </div>
  );
}

/** Judul yang naik kata per kata. */
export function Rise({ text, start = 0 }: { text: string; start?: number }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <React.Fragment key={i}>
          <span className="rise" style={{ "--i": i + start } as React.CSSProperties}>
            <span>{w}</span>
          </span>{" "}
        </React.Fragment>
      ))}
    </>
  );
}

export function LevelBadge({ level }: { level: string }) {
  const n = level === "Pemula" ? 1 : level === "Intermediate" ? 2 : 3;
  return (
    <span className="inline-flex items-center gap-2 text-[13px] font-semibold">
      <span className="flex items-end gap-[3px]" aria-hidden="true">
        {[1, 2, 3].map((k) => (
          <span
            key={k}
            className="w-[5px] rounded-sm bg-current"
            style={{ height: 4 + k * 3, opacity: k <= n ? 1 : 0.25 }}
          />
        ))}
      </span>
      {level}
    </span>
  );
}

export function PageHeader({ title, desc }: { title: string; desc?: string }) {
  return (
    <header className="mb-10 max-w-3xl pt-4 sm:pt-8">
      <h1 className="text-[2.1rem] font-bold leading-[1.08] sm:text-5xl">
        <Rise text={title} />
      </h1>
      {desc && <p className="mt-5 max-w-[60ch] text-[17px] leading-relaxed text-muted">{desc}</p>}
    </header>
  );
}

export function InfoCallout({
  tone = "blue",
  title,
  children,
}: {
  tone?: "blue" | "green" | "amber" | "violet";
  title: string;
  children: React.ReactNode;
}) {
  const bg = {
    blue: "rgba(134,197,255,.2)",
    green: "rgba(116,221,168,.22)",
    amber: "rgba(255,208,74,.24)",
    violet: "rgba(187,164,255,.24)",
  }[tone];
  return (
    <div className="rounded-xl p-4" style={{ background: bg }}>
      <p className="mb-1 text-[15px] font-semibold">{title}</p>
      <div className="text-[15px] leading-relaxed text-muted">{children}</div>
    </div>
  );
}
