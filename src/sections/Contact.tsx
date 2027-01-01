import { ProfileLinks } from "../components/Links.tsx";
import { profile } from "../data/profile.ts";
import styles from "./Contact.module.css";

export function Contact() {
  return (
    <footer className={`section ${styles.contact}`} id="contact">
      <h2 className="lead">Get in touch</h2>
      <a data-reveal="" className={styles.email} href={`mailto:${profile.email}`}>{profile.email}</a>
      <div className="actions"><ProfileLinks /></div>
    </footer>
  );
}
