import { Fragment, useEffect, useRef } from "react";
import { order } from "../useReveal.ts";
import styles from "./Name.module.css";

const STIFFNESS = 0.07;
const DAMPING = 0.84;

/** The name, in letters that give way to the pointer and then find their place again. */
export function Name({ children }: { children: string }) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const heading = ref.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const letters = [...heading.querySelectorAll<HTMLElement>("[data-letter]")].map((element) => ({ element, x: 0, y: 0, vx: 0, vy: 0 }));
    let pointer: { x: number; y: number } | null = null;
    let frame = 0;

    const step = () => {
      const box = heading.getBoundingClientRect();
      const reach = parseFloat(getComputedStyle(heading).fontSize) * 0.9;
      let moving = pointer !== null;
      // Resting places come from layout, which translate does not change. Read all, then write.
      const centres = letters.map(({ element }) => [box.left + element.offsetLeft + element.offsetWidth / 2, box.top + element.offsetTop + element.offsetHeight / 2] as const);
      letters.forEach((letter, i) => {
        const [cx, cy] = centres[i]!;
        if (pointer) {
          const dx = cx - pointer.x;
          const dy = cy - pointer.y;
          const distance = Math.hypot(dx, dy) || 1;
          const push = Math.max(0, 1 - distance / reach) * reach * 0.035;
          letter.vx += (dx / distance) * push;
          letter.vy += (dy / distance) * push;
        }
        letter.vx = (letter.vx - letter.x * STIFFNESS) * DAMPING;
        letter.vy = (letter.vy - letter.y * STIFFNESS) * DAMPING;
        letter.x += letter.vx;
        letter.y += letter.vy;
        const still = Math.abs(letter.x) + Math.abs(letter.y) + Math.abs(letter.vx) + Math.abs(letter.vy) < 0.1;
        if (still) letter.x = letter.y = letter.vx = letter.vy = 0;
        else moving = true;
        letter.element.style.translate = still ? "" : `${letter.x.toFixed(1)}px ${letter.y.toFixed(1)}px`;
        letter.element.style.rotate = still ? "" : `${(letter.x * 0.12).toFixed(2)}deg`;
      });
      frame = moving ? requestAnimationFrame(step) : 0;
    };
    const move = (event: PointerEvent) => {
      pointer = { x: event.clientX, y: event.clientY };
      frame ||= requestAnimationFrame(step);
    };
    const leave = () => { pointer = null; };
    heading.addEventListener("pointermove", move);
    heading.addEventListener("pointerdown", move);
    for (const type of ["pointerleave", "pointerup", "pointercancel"] as const) heading.addEventListener(type, leave);
    return () => {
      cancelAnimationFrame(frame);
      heading.removeEventListener("pointermove", move);
      heading.removeEventListener("pointerdown", move);
      for (const type of ["pointerleave", "pointerup", "pointercancel"] as const) heading.removeEventListener(type, leave);
    };
  }, []);

  let index = 0;
  return (
    <h1 ref={ref} className={styles.name} aria-label={children}>
      {children.split(" ").map((word, i) => (
        <Fragment key={word}>
          {i > 0 && " "}
          <span className={styles.word} aria-hidden="true">
            {[...word].map((letter, j) => <span key={j} data-letter="" className={styles.letter} style={order(index++)}>{letter}</span>)}
          </span>
        </Fragment>
      ))}
    </h1>
  );
}
