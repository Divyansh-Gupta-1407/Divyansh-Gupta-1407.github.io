import { useEffect, useRef, useState } from "react";
import { Unbroken } from "../Unbroken.tsx";
import { useWidth } from "../useWidth.ts";
import { TallPlot, WidePlot } from "./Plot.tsx";
import { END, KEY_MOMENTS, momentAt, REST } from "./scenario.ts";
import styles from "./SpaceTime.module.css";

/** Example seconds per real second. */
const SPEED = 6;
const STEP_MS = 1800;
const LAST = KEY_MOMENTS.at(-1)!;

const prefersReducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export function SpaceTime() {
  const [t, setT] = useState(REST);
  const [playing, setPlaying] = useState(false);
  const [plot, width] = useWidth<HTMLDivElement>();
  const touched = useRef(false);
  const second = Math.floor(t);
  const { row, note } = momentAt(second);

  // Plays by itself once, when the drawing is first in view.
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      if (touched.current) return;
      setT(0);
      setPlaying(true);
    }, { threshold: 0.6 });
    observer.observe(plot.current!);
    return () => observer.disconnect();
  }, [plot]);

  useEffect(() => {
    if (!playing) return;
    if (prefersReducedMotion()) {
      const id = setInterval(() => setT((now) => KEY_MOMENTS.find((moment) => moment > now) ?? LAST), STEP_MS);
      return () => clearInterval(id);
    }
    let before = performance.now();
    let frame = requestAnimationFrame(function next(now) {
      // A hidden tab pauses frames; do not jump when it returns.
      const passed = Math.min(Math.max(now - before, 0), 100) / 1000;
      before = now;
      setT((current) => Math.min(current + passed * SPEED, END));
      frame = requestAnimationFrame(next);
    });
    return () => cancelAnimationFrame(frame);
  }, [playing]);

  // Stop at the end, whichever way it was reached.
  useEffect(() => {
    if (playing && t >= (prefersReducedMotion() ? LAST : END)) setPlaying(false);
  }, [playing, t]);

  const toggle = () => {
    touched.current = true;
    if (!playing && t >= LAST) setT(0);
    setPlaying(!playing);
  };

  return (
    <figure className={styles.figure}>
      <figcaption className={styles.caption}>
        <div>
          <h3 className="lead"><Unbroken>A worker freezes mid-job. Its late write is refused.</Unbroken></h3>
          <p className="muted">Default settings, example timing</p>
        </div>
        <button type="button" className="button" onClick={toggle}>{playing ? "Pause" : "Play"}</button>
      </figcaption>
      <div ref={plot}>
        {width === null ? (
          // Before measuring, and without JavaScript, CSS picks the one that fits.
          <><WidePlot width={1120} t={t} className={styles.wide} /><TallPlot width={340} t={t} className={styles.tall} /></>
        ) : width < 700 ? <TallPlot width={width} t={t} /> : <WidePlot width={width} t={t} />}
      </div>
      <input className={styles.slider} type="range" min={0} max={END} value={second} aria-label="Time in the example, in seconds" aria-valuetext={`${second} seconds. ${note}`}
        onChange={(event) => { touched.current = true; setPlaying(false); setT(event.target.valueAsNumber); }} />
      <div className={styles.readout}>
        <dl>
          <div><dt>status</dt><dd>{row.status}</dd></div>
          <div><dt>attempt</dt><dd>{row.attempt}</dd></div>
          <div><dt>worker_id</dt><dd>{row.worker}</dd></div>
          <div><dt>lease</dt><dd>{row.lease}</dd></div>
        </dl>
        <p><Unbroken>{note}</Unbroken></p>
      </div>
    </figure>
  );
}
