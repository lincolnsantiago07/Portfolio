import { BrowserRouter } from "react-router-dom";
import { ReactLenis } from "lenis/react";
import { MotionConfig } from "framer-motion";
import { useReducedMotionPref } from "./hooks/useMotionPreference";
import "./App.css";
import { NavBar } from "./components/NavBar/NavBar";
import { Banner } from "./components/Banner/Banner";
import { About } from "./components/About/About";
import { ScoreBoard } from "./components/ScoreBoard/ScoreBoard";
import { Skills } from "./components/Skills/Skills";
import { Projects } from "./components/MyProjects/Projects";
import { Toolbox } from "./components/Toolbox/Toolbox";
import { Contact } from "./components/Contact/Contact";
import { Experience } from "./components/Experience/Experience";
import { Credits } from "./components/Credits/Credits";
import { Footer } from "./components/Footer/Footer";

/**
 * Scroll suave com roda do mouse (desktop).
 * - syncTouch fica desligado: no celular o scroll nativo (inércia do sistema) é mais fluido
 *   e não prende o gesto.
 * - touchMultiplier/wheelMultiplier em 1 evitam "pular" trechos (sensação de distância).
 */
const LENIS_OPTIONS = {
  lerp: 0.12,
  wheelMultiplier: 1,
  touchMultiplier: 1,
  smoothWheel: true,
  syncTouch: false,
};

function App() {
  const reducedMotion = useReducedMotionPref();

  const content = (
    <MotionConfig reducedMotion={reducedMotion ? "user" : "never"}>
      <div className="App">
        <BrowserRouter basename="/Portfolio">
          <NavBar />
          <main id="main">
            <Banner />
            <About />
            <ScoreBoard />
            <Skills />
            <Projects />
            <Toolbox />
            <Contact />
            <Experience />
            <Credits />
          </main>
          <Footer />
        </BrowserRouter>
      </div>
    </MotionConfig>
  );

  // Quem pediu menos movimento no sistema fica com o scroll nativo, sem Lenis.
  if (reducedMotion) return content;

  return (
    <ReactLenis root options={LENIS_OPTIONS}>
      {content}
    </ReactLenis>
  );
}

export default App;
