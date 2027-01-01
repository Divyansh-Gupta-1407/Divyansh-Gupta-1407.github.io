import { ProfileLinks } from "../components/Links.tsx";
import { SpaceTime } from "../components/SpaceTime/SpaceTime.tsx";
import { profile } from "../data/profile.ts";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero}>
      <h1>I build systems, then break them to see what holds.</h1>
      <div className={styles.intro}>
        <p>
          {profile.name}, software engineer. Backend and distributed systems, with a background in machine learning.
        </p>
        <div className="actions">
          <a className="button primary" href={`mailto:${profile.email}`}>Email me</a>
          <ProfileLinks />
        </div>
      </div>
      <SpaceTime />
    </section>
  );
}
