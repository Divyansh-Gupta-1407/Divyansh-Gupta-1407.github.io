import { Dot, Drawing, Label, Line } from "./Diagram.tsx";
import { order } from "../useReveal.ts";
import styles from "./MessagePath.module.css";
import { useWidth } from "./useWidth.ts";

/** How a ConfigMesh change travels. Order only; the distances are not durations. */
const LANES = ["API", "PostgreSQL", "Redis", "Backend", "SDK"];
const MESSAGES: { from: number; to: number; text: string; short?: string }[] = [
  { from: 0, to: 1, text: "saves version 8 + event", short: "saves 8 + event" },
  { from: 1, to: 0, text: "waiting event" },
  { from: 0, to: 2, text: "“version 8 exists”", short: "“8 exists”" },
  { from: 2, to: 3, text: "to every instance", short: "to all of them" },
  { from: 3, to: 4, text: "version 8" },
  { from: 4, to: 3, text: "asks for it" },
  { from: 3, to: 4, text: "snapshot 8, swapped in" },
];
const DESCRIPTION =
  "A change is saved together with its event in PostgreSQL. The API publishes the event to Redis, which tells every backend. The backend tells the SDK, and the SDK fetches the new snapshot and swaps it in.";

function Path({ width, className }: { width: number; className?: string }) {
  const height = MESSAGES.length * 58 + 52;
  const narrow = width < 480;
  const inset = 16;
  const x = (lane: number) => inset + (lane * (width - inset * 2)) / 4;
  return (
    <Drawing width={width} height={height} label={DESCRIPTION} className={className}>
      {LANES.map((name, i) => (
        <g key={name}>
          <Line from={[x(i), 30]} to={[x(i), height - 4]} color="d-lane" />
          {i === 0 ? <Label x={0} y={16}>{name}</Label>
            : i === 4 ? <Label x={width} y={16} anchor="end">{name}</Label>
            : <Label x={x(i)} y={16} anchor="middle">{narrow && i === 1 ? "Postgres" : name}</Label>}
        </g>
      ))}
      {MESSAGES.map(({ from, to, text, short }, i) => {
        const y = 62 + i * 58;
        const last = i === MESSAGES.length - 1;
        const color = last ? "committed" : "d-active";
        // Labels sit on the emptier side of the arrow.
        const left = Math.max(from, to) > 2;
        return (
          <g key={text} className={styles.message} style={order(i)}>
            <Line from={[x(from), y]} to={[x(to), y + 14]} color={color} />
            <Dot at={[x(to), y + 14]} color={color} />
            <Label x={left ? Math.min(x(from), x(to)) - 10 : Math.max(x(from), x(to)) + 12} y={y + 12} tone={last ? "committed" : "muted"} anchor={left ? "end" : "start"}>{(narrow && short) || text}</Label>
          </g>
        );
      })}
    </Drawing>
  );
}

export function MessagePath() {
  const [ref, width] = useWidth<HTMLDivElement>();
  return (
    <div ref={ref} className={styles.path} data-reveal="">
      {width === null ? <><Path width={680} className={styles.wide} /><Path width={340} className={styles.narrow} /></> : <Path width={width} />}
    </div>
  );
}
