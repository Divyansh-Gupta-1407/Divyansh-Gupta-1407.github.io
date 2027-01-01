import { ProfileLinks } from "../components/Links.tsx";
import { Name } from "../components/Name.tsx";
import { profile } from "../data/profile.ts";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero}>
      <Name>{profile.name}</Name>
      <div className={styles.intro}>
        <div>
          <p className={styles.statement}>I build systems, then break them to see what holds.</p>
          <p className="muted">Software engineer. Backend and distributed systems, with a background in machine learning.</p>
        </div>
        <div className="actions">
          <a className="button primary" href={`mailto:${profile.email}`}>Email me</a>
          <ProfileLinks />
        </div>
      </div>
    </section>
  );
}
