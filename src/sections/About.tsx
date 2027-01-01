import type { CSSProperties } from "react";
import styles from "./About.module.css";

export function About() {
  return (
    <section className={`section ${styles.about}`} id="about">
      <div className="prose" data-reveal="">
        <h2>Why is it designed that way?</h2>
        <p>That is the question I care about, more than whether the code runs. It is why I build things like job queues from the ground up, then freeze a worker to see what the design was for.</p>
        <p>I study Computer Science and AI at Manipal Institute of Technology, Bengaluru, graduating in 2027.</p>
        <p className="muted">Exploring now: distributed systems, operating systems, networks and system design.</p>
      </div>
      <picture data-reveal="" style={{ "--i": 1 } as CSSProperties}>
        <source type="image/webp" srcSet="/images/divyansh-400.webp 400w, /images/divyansh-753.webp 753w" sizes="(max-width: 480px) 90vw, (max-width: 820px) 300px, 32vw" />
        <img src="/images/divyansh-753.jpg" width={753} height={950} loading="lazy" decoding="async" alt="Divyansh Gupta at sunset, with parked aircraft behind" />
      </picture>
    </section>
  );
}
