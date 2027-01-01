import type { ReactNode } from "react";
import styles from "./Diagram.module.css";

/** Shared drawing parts. Labels stay 14 px because diagrams are drawn at their real width. */
type Tone = "text" | "muted" | "committed" | "refused";

export function Label(p: { x: number; y: number; tone?: Tone; hidden?: boolean; anchor?: "start" | "middle" | "end"; children: ReactNode }) {
  return <text x={p.x} y={p.y} className={`${styles[p.tone ?? "text"]} ${p.hidden ? styles.hidden : ""}`} textAnchor={p.anchor ?? "start"}>{p.children}</text>;
}

export function Line(p: { from: [number, number]; to: [number, number]; color: string; width?: number; dashed?: boolean }) {
  return (
    <line pathLength={p.dashed ? undefined : 1} x1={p.from[0]} y1={p.from[1]} x2={p.to[0]} y2={p.to[1]} style={{ stroke: `var(--${p.color})` }}
      strokeWidth={p.width ?? 2} strokeDasharray={p.dashed ? "2 7" : undefined} />
  );
}

export function Dot({ at: [x, y], color, hidden }: { at: [number, number]; color: string; hidden?: boolean }) {
  return <circle cx={x} cy={y} r={5} className={`${styles.dot} ${hidden ? styles.hidden : ""}`} style={{ fill: `var(--${color})` }} />;
}

export function Drawing(p: { width: number; height: number; label: string; className?: string; children: ReactNode }) {
  return (
    <svg className={`${styles.drawing} ${p.className ?? ""}`} viewBox={`0 0 ${p.width} ${p.height}`} height={p.height} role="img" aria-label={p.label}>
      {p.children}
    </svg>
  );
}
