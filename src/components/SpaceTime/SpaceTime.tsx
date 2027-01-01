import { useEffect, useRef, useState } from "react";
import { Unbroken } from "../Unbroken.tsx";
import { useWidth } from "../useWidth.ts";
import { TallPlot, WidePlot } from "./Plot.tsx";
import { END, KEY_MOMENTS, momentAt, REST } from "./scenario.ts";
import styles from "./SpaceTime.module.css";

const TICK_MS = 170;
const STEP_MS = 1800;

const prefersReducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export function SpaceTime() {
  const [t, setT] = useState(REST);
  const [playing, setPlaying] = useState(false);
  const touched = useRef(false);
  const [plot, width] = useWidth<HTMLDivElement>();
  const { row, note } = momentAt(t);

  useEffect(() => {
    if (!playing) return;
    const stepped = prefersReducedMotion();
    const last = stepped ? KEY_MOMENTS.at(-1)! : END;
    const id = setInterval(() => {
      setT((now) => (stepped ? (KEY_MOMENTS.find((moment) => moment > now) ?? last) : Math.min(now + 1, last)));
    }, stepped ? STEP_MS : TICK_MS);
    return () => clearInterval(id);
  }, [playing]);

  // Stop at the end, whichever way it was reached.
  useEffect(() => {
    if (playing && t >= (prefersReducedMotion() ? KEY_MOMENTS.at(-1)! : END)) setPlaying(false);
  }, [playing, t]);

  const toggle = () => {
    // The figure rests near the end, so the first Play tells the story from the start.
    if (!playing && (!touched.current || t >= KEY_MOMENTS.at(-1)!)) setT(0);
    touched.current = true;
    setPlaying(!playing);
  };

  return (
    <figure className={styles.figure}>
      <figcaption className={styles.caption}>
        <div>
          <h2 className="lead"><Unbroken>A worker freezes mid-job. Its late write is refused.</Unbroken></h2>
          <p className="muted">ForgeFlow, default settings, example timing</p>
        </div>
        <button type="button" className="button" onClick={toggle}>{playing ? "Pause" : "Play"}</button>
      </figcaption>
      <div ref={plot}>
        {width === null ? (
          // Before measuring, and without JavaScript, CSS picks the one that fits.
          <><WidePlot width={1120} t={t} className={styles.wide} /><TallPlot width={340} t={t} className={styles.tall} /></>
        ) : width < 700 ? <TallPlot width={width} t={t} /> : <WidePlot width={width} t={t} />}
      </div>
      <input className={styles.slider} type="range" min={0} max={END} value={t} aria-label="Time in the example, in seconds" aria-valuetext={`${t} seconds. ${note}`}
        onChange={(event) => { touched.current = true; setPlaying(false); setT(event.target.valueAsNumber); }} />
      <div className={styles.readout}>
        <dl>
          <div><dt>status</dt><dd>{row.status}</dd></div>
          <div><dt>attempt</dt><dd>{row.attempt}</dd></div>
          <div><dt>worker_id</dt><dd>{row.worker}</dd></div>
          <div><dt>lease</dt><dd>{row.lease}</dd></div>
        </dl>
        <p>{note}</p>
      </div>
    </figure>
  );
}
