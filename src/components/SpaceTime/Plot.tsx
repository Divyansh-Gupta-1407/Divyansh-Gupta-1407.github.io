import { Dot, Drawing, Label, Line } from "../Diagram.tsx";
import { at, END } from "./scenario.ts";

const DESCRIPTION =
  "Worker A claims attempt 1, renews its lease once and freezes. The lease expires. Worker B claims attempt 2. Worker A wakes and its write is refused. Worker B succeeds.";

type Point = [number, number];
const leases = [[at.claimA, at.expire], [at.claimB, at.doneB]] as const;

/** Time runs to the right. */
export function WidePlot({ width, t, className }: { width: number; t: number; className?: string }) {
  const height = 330;
  const x = (s: number) => 120 + (s / END) * (width - 132);
  const [a, db, b] = [62, 166, 270] as const;
  const late = x(at.wakeA);
  const message = (s: number, lane: number) => (
    <g key={s}><Line from={[x(s), lane]} to={[x(s), db]} color="committed" /><Dot at={[x(s), lane]} color="committed" /></g>
  );
  return (
    <Drawing width={width} height={height} label={DESCRIPTION} className={className}>
      <Label x={0} y={a + 5}>Worker A</Label><Label x={0} y={db + 5}>PostgreSQL</Label><Label x={0} y={b + 5}>Worker B</Label>
      <Line from={[x(0), db]} to={[x(END), db]} color="d-lane" />
      {leases.map(([s, e]) => <rect key={s} x={x(s)} y={db - 7} width={x(e) - x(s)} height={14} style={{ fill: "var(--d-lease)" }} />)}
      <Line from={[x(at.claimA), a]} to={[x(at.freezeA), a]} color="d-active" />
      <Line from={[x(at.freezeA), a]} to={[late, a]} color="d-idle" dashed />
      <Line from={[late, a]} to={[x(at.wakeA + 4), a]} color="d-active" />
      <Line from={[x(at.claimB), b]} to={[x(at.doneB), b]} color="d-active" />
      {message(at.claimA, a)}{message(at.renewA, a)}{message(at.claimB, b)}{message(at.doneB, b)}
      <Line from={[late, a]} to={[late, db - 22]} color="refused" />
      <Cross at={[late, db - 22]} /><Dot at={[late, a]} color="refused" />
      <Line from={[x(t), 16]} to={[x(t), height - 22]} color="d-active" width={1} />
      <Label x={x(at.claimA)} y={a - 20}>claims, attempt 1</Label>
      <Label x={Math.max(x(at.freezeA) + 8, x(0) + 160)} y={a - 20} tone="muted">frozen</Label>
      <Label x={late - 10} y={a - 20} tone="refused" anchor="end">wakes, writes as 1</Label>
      <Label x={x(at.renewA) + 10} y={db - 26} tone="muted">renews lease</Label>
      <Label x={x(at.expire)} y={db + 34} tone="muted" anchor="end">lease expires</Label>
      <Label x={x(at.claimB) - 12} y={b + 5} anchor="end">claims, attempt 2</Label>
      <Label x={x(at.doneB)} y={b + 30} tone="committed" anchor="middle">succeeds</Label>
      <Label x={Math.min(x(t), width - 18)} y={height - 4} anchor="middle">{t} s</Label>
    </Drawing>
  );
}

/** Time runs downwards. */
export function TallPlot({ width, t, className }: { width: number; t: number; className?: string }) {
  const height = 560;
  const y = (s: number) => 44 + (s / END) * 480;
  const [a, db, b] = [14, width / 2, width - 14] as const;
  const late = y(at.wakeA);
  const message = (s: number, lane: number) => (
    <g key={s}><Line from={[lane, y(s)]} to={[db, y(s)]} color="committed" /><Dot at={[lane, y(s)]} color="committed" /></g>
  );
  return (
    <Drawing width={width} height={height} label={DESCRIPTION} className={className}>
      <Label x={0} y={18}>Worker A</Label><Label x={db} y={18} anchor="middle">PostgreSQL</Label><Label x={width} y={18} anchor="end">Worker B</Label>
      <Line from={[db, y(0)]} to={[db, y(END)]} color="d-lane" />
      {leases.map(([s, e]) => <rect key={s} x={db - 6} y={y(s)} width={12} height={y(e) - y(s)} style={{ fill: "var(--d-lease)" }} />)}
      <Line from={[a, y(at.claimA)]} to={[a, y(at.freezeA)]} color="d-active" />
      <Line from={[a, y(at.freezeA)]} to={[a, late]} color="d-idle" dashed />
      <Line from={[a, late]} to={[a, y(at.wakeA + 4)]} color="d-active" />
      <Line from={[b, y(at.claimB)]} to={[b, y(at.doneB)]} color="d-active" />
      {message(at.claimA, a)}{message(at.renewA, a)}{message(at.claimB, b)}{message(at.doneB, b)}
      <Line from={[a, late]} to={[db - 20, late]} color="refused" />
      <Cross at={[db - 19, late]} /><Dot at={[a, late]} color="refused" />
      <Line from={[0, y(t)]} to={[width, y(t)]} color="d-active" width={1} />
      <Label x={26} y={y(at.claimA) + 24}>attempt 1</Label>
      <Label x={26} y={y(at.renewA) + 24} tone="muted">renews</Label>
      <Label x={26} y={y(27)} tone="muted">frozen</Label>
      <Label x={db + 14} y={y(at.expire) + 4} tone="muted">lease expires</Label>
      <Label x={b - 14} y={y(at.claimB) - 10} anchor="end">attempt 2</Label>
      <Label x={26} y={late - 12} tone="refused">writes as 1</Label>
      <Label x={b - 14} y={y(at.doneB) + 24} tone="committed" anchor="end">succeeds</Label>
    </Drawing>
  );
}

function Cross({ at: [x, y] }: { at: Point }) {
  return <><Line from={[x - 7, y - 7]} to={[x + 7, y + 7]} color="refused" /><Line from={[x - 7, y + 7]} to={[x + 7, y - 7]} color="refused" /></>;
}
