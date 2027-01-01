import { useEffect, useState } from "react";
import { profile } from "../data/profile.ts";
import styles from "./Header.module.css";

export function Header() {
  // The large name has scrolled away, so the small one takes over.
  const [named, setNamed] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setNamed(!entry?.isIntersecting));
    observer.observe(document.querySelector("h1")!);
    return () => observer.disconnect();
  }, []);

  return (
    <header className={styles.header}>
      <a className={styles.home} href="#top" aria-label={`${profile.name}, back to top`}>
        <img src="/images/divyansh-face.webp" width={64} height={64} alt="" />
        <span className={named ? styles.named : undefined}>{profile.name}</span>
      </a>
      <nav aria-label="Main">
        <a href="#work">Work</a><a href="#research">Research</a><a href="#about">About</a><a href="#contact">Contact</a>
      </nav>
    </header>
  );
}
