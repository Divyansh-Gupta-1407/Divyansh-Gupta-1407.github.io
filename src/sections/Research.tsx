import { Fragment } from "react";
import { Unbroken } from "../components/Unbroken.tsx";
import { papers } from "../data/papers.ts";
import { profile } from "../data/profile.ts";
import styles from "./Research.module.css";

/** Names never split across lines, and the site owner's stands out. */
const Authors = ({ names }: { names: string }) => names.split(", ").map((name, i) => (
  <Fragment key={name}>{i > 0 && ", "}<span className={`unbroken ${name === profile.name ? styles.me : ""}`}>{name}</span></Fragment>
));

export function Research() {
  return (
    <section className="section" id="research">
      <h2 data-reveal="">Research</h2>
      <p className={`muted ${styles.intro}`}><Unbroken>Medical image segmentation, with co-authors. My part was the implementation, the technical architecture and the research pipeline.</Unbroken></p>
      <div className={styles.papers}>
        {papers.map(({ title, status, authors, finding, link }) => (
          <article key={title} data-reveal="">
            <p className="muted">{status}</p>
            <div className="prose">
              <h3 className="lead"><Unbroken>{title}</Unbroken></h3>
              <p><Unbroken>{finding}</Unbroken></p>
              <p className="muted"><Authors names={authors} /></p>
              {link && <a className="link" href={link.href}>{link.label}</a>}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
