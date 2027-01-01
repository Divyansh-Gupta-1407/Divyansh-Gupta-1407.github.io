import { About } from "./sections/About.tsx";
import { Contact } from "./sections/Contact.tsx";
import { Header } from "./sections/Header.tsx";
import { Hero } from "./sections/Hero.tsx";
import { Research } from "./sections/Research.tsx";
import { Stack } from "./sections/Stack.tsx";
import { Work } from "./sections/Work.tsx";
import { useReveal } from "./useReveal.ts";

export function App() {
  useReveal();
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Work />
        <Stack />
        <Research />
        <About />
      </main>
      <Contact />
    </>
  );
}
