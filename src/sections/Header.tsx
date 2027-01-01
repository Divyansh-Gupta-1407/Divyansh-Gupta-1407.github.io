import { profile } from "../data/profile.ts";
import styles from "./Header.module.css";

export function Header() {
  return (
    <header className={styles.header}>
      <a className={styles.name} href="#top">{profile.name}</a>
      <nav aria-label="Main">
        <a href="#work">Work</a><a href="#research">Research</a><a href="#about">About</a><a href="#contact">Contact</a>
      </nav>
    </header>
  );
}
