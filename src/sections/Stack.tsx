import { stack } from "../data/stack.ts";
import { order } from "../useReveal.ts";
import styles from "./Stack.module.css";

export function Stack() {
  return (
    <section className="section">
      <h2 className="lead">What I work with</h2>
      <dl className={styles.list}>
        {stack.map(({ area, items }, i) => <div key={area} data-reveal="" style={order(i)}><dt>{area}</dt><dd>{items}</dd></div>)}
      </dl>
    </section>
  );
}
