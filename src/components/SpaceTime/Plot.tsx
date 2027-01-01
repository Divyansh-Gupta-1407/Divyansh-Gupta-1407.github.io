import { Dot, Drawing, Label, Line } from "../Diagram.tsx";
import { at, END, LEASE } from "./scenario.ts";

const DESCRIPTION =
  "Worker A claims attempt 1, renews its lease once and freezes. The lease expires. Worker B claims attempt 2. Worker A wakes and its write is refused. Worker B succeeds.";

type Point = [number, number];

/** Seconds a message takes to cross the drawing. Only for show: real ones take milliseconds. */
const CROSSING = 1.5;

/** How long the database promises the job to its worker, as known at second t. */
function leasesAt(t: number) {
  const first = { start: at.claimA, end: at.expire, until: t < at.renewA ? at.claimA + LEASE : at.expire };
  const second = { start: at.claimB, end: at.doneB, until: t < at.doneB ? END : at.doneB };
  return [first, second].filter(({ start }) => t >= start);
}

/**
 * Everything that has happened by second t. Lanes differ between the two layouts,
 * so `point` turns a second and a lane into a position.
 */
function Story({ t, lanes: [a, db, b], stop, bar, point }: {
  t: number;
  lanes: [number, number, number];
  /** Where the refused write ends, just short of the database. */
  stop: number;
  bar: number;
  point: (second: number, lane: number) => Point;
}) {
  const stretch = (from: number, to: number, lane: number, color: string, dashed = false) =>
    t > from && <Line from={point(from, lane)} to={point(Math.min(t, to), lane)} color={color} dashed={dashed} />;
  const message = (s: number, lane: number, end: number, color: string) => {
    const progress = Math.min(Math.max((t - s) / CROSSING, 0), 1);
    return (
      <g key={s}>
        {progress > 0 && <Line from={point(s, lane)} to={point(s, lane + (end - lane) * progress)} color={color} />}
        <Dot at={point(s, lane)} color={color} hidden={t < s} />
      </g>
    );
  };
  const lease = (from: number, to: number, opacity: number) => {
    const [[x1, y1], [x2, y2]] = [point(from, db), point(to, db)];
    const across = y1 === y2;
    return <rect x={across ? x1 : x1 - bar / 2} y={across ? y1 - bar / 2 : y1} width={across ? x2 - x1 : bar} height={across ? bar : y2 - y1} style={{ fill: "var(--d-lease)", opacity }} />;
  };
  const working = (from: number, to: number, lane: number) => t > from && t < to && <Dot at={point(t, lane)} color="d-active" />;
  return (
    <>
      {leasesAt(t).map(({ start, end, until }) => (
        <g key={start}>{lease(start, until, t < end ? 0.35 : 0)}{lease(start, Math.min(t, end), 1)}</g>
      ))}
      {stretch(at.claimA, at.freezeA, a, "d-active")}
      {stretch(at.freezeA, at.wakeA, a, "d-idle", true)}
      {stretch(at.wakeA, at.wakeA + 4, a, "d-active")}
      {stretch(at.claimB, at.doneB, b, "d-active")}
      {working(at.claimA, at.freezeA, a)}{working(at.claimB, at.doneB, b)}
      {message(at.claimA, a, db, "committed")}{message(at.renewA, a, db, "committed")}
      {message(at.claimB, b, db, "committed")}{message(at.doneB, b, db, "committed")}
      {message(at.wakeA, a, stop, "refused")}
      {t >= at.wakeA + CROSSING && <Cross at={point(at.wakeA, stop)} />}
    </>
  );
}

/** Time runs to the right. */
export function WidePlot({ width, t, className }: { width: number; t: number; className?: string }) {
  const height = 330;
  const x = (s: number) => 120 + (s / END) * (width - 132);
  const [a, db, b] = [62, 166, 270] as const;
  return (
    <Drawing width={width} height={height} label={DESCRIPTION} className={className}>
      <Label x={0} y={a + 5}>Worker A</Label><Label x={0} y={db + 5}>PostgreSQL</Label><Label x={0} y={b + 5}>Worker B</Label>
      {[a, db, b].map((lane) => <Line key={lane} from={[x(0), lane]} to={[x(END), lane]} color="d-lane" width={1} />)}
      <Story t={t} lanes={[a, db, b]} stop={db - 22} bar={14} point={(s, lane) => [x(s), lane]} />
      <Line from={[x(t), 16]} to={[x(t), height - 22]} color="d-active" width={1} />
      <Label x={x(at.claimA)} y={a - 20}>claims, attempt 1</Label>
      <Label x={Math.max(x(at.freezeA) + 8, x(0) + 160)} y={a - 20} tone="muted" hidden={t < at.freezeA}>frozen</Label>
      <Label x={x(at.wakeA) - 10} y={a - 20} tone="refused" anchor="end" hidden={t < at.wakeA}>wakes, writes as 1</Label>
      <Label x={x(at.renewA) + 10} y={db - 26} tone="muted" hidden={t < at.renewA}>renews lease</Label>
      <Label x={x(at.expire)} y={db + 34} tone="muted" anchor="end" hidden={t < at.expire}>lease expires</Label>
      <Label x={x(at.claimB) - 12} y={b + 5} anchor="end" hidden={t < at.claimB}>claims, attempt 2</Label>
      <Label x={x(at.doneB)} y={b + 30} tone="committed" anchor="middle" hidden={t < at.doneB}>succeeds</Label>
      <Label x={Math.min(x(t), width - 18)} y={height - 4} anchor="middle">{Math.floor(t)} s</Label>
    </Drawing>
  );
}

/** Time runs downwards. */
export function TallPlot({ width, t, className }: { width: number; t: number; className?: string }) {
  const height = 560;
  const y = (s: number) => 44 + (s / END) * 480;
  const [a, db, b] = [14, width / 2, width - 14] as const;
  return (
    <Drawing width={width} height={height} label={DESCRIPTION} className={className}>
      <Label x={0} y={18}>Worker A</Label><Label x={db} y={18} anchor="middle">PostgreSQL</Label><Label x={width} y={18} anchor="end">Worker B</Label>
      {[a, db, b].map((lane) => <Line key={lane} from={[lane, y(0)]} to={[lane, y(END)]} color="d-lane" width={1} />)}
      <Story t={t} lanes={[a, db, b]} stop={db - 19} bar={12} point={(s, lane) => [lane, y(s)]} />
      <Line from={[0, y(t)]} to={[width, y(t)]} color="d-active" width={1} />
      <Label x={26} y={y(at.claimA) + 24}>attempt 1</Label>
      <Label x={26} y={y(at.renewA) + 24} tone="muted" hidden={t < at.renewA}>renews</Label>
      <Label x={26} y={y(27)} tone="muted" hidden={t < at.freezeA}>frozen</Label>
      <Label x={db + 14} y={y(at.expire) + 4} tone="muted" hidden={t < at.expire}>lease expires</Label>
      <Label x={b - 14} y={y(at.claimB) - 10} anchor="end" hidden={t < at.claimB}>attempt 2</Label>
      <Label x={26} y={y(at.wakeA) - 12} tone="refused" hidden={t < at.wakeA}>writes as 1</Label>
      <Label x={b - 14} y={y(at.doneB) + 24} tone="committed" anchor="end" hidden={t < at.doneB}>succeeds</Label>
    </Drawing>
  );
}

function Cross({ at: [x, y] }: { at: Point }) {
  return <><Line from={[x - 7, y - 7]} to={[x + 7, y + 7]} color="refused" /><Line from={[x - 7, y + 7]} to={[x + 7, y - 7]} color="refused" /></>;
}
