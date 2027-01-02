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
import { BASE_PATH } from "./config/site";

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

  // Com o movimento desligado no botão, o Lenis fica no modo nativo (sem scroll suave).
  const lenisOptions = reducedMotion
    ? { ...LENIS_OPTIONS, smoothWheel: false, lerp: 1 }
    : LENIS_OPTIONS;

  return (
    <ReactLenis root options={lenisOptions}>
      <MotionConfig reducedMotion={reducedMotion ? "always" : "never"}>
        <div className="App">
          <BrowserRouter basename={BASE_PATH}>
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
    </ReactLenis>
  );
}

export default App;
