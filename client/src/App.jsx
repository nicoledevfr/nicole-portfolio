import Menu from "./componentes/Menu/Menu";
import Home from "./pages/Inicio/Inicio";
import AboutMe from "./pages/AboutMe/AboutMe";
import Skills from "./pages/Skills/Skills";
import Contato  from "./pages/Contato/Contato";
import Projects from "./pages/Projects/Projects";
import Footer from "./componentes/Footer/Footer";

// os 2 novos
import LenisScroll from "./components/animations/LenisScroll";
import Reveal from "./components/animations/Reveal";
import { motion, useScroll, useSpring } from "framer-motion";

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { 
    stiffness: 100, 
    damping: 30, 
    restDelta: 0.001 
  });

  return (
    <>
      <LenisScroll />
      <motion.div 
        style={{ scaleX }} 
        className="fixed top-0 left-0 right-0 h-1 bg-[#8ab4f8] origin-left z-[9999]" 
      />

      <Menu />
      
      <Reveal>
        <Home />
      </Reveal>

      <Reveal>
        <Projects />
      </Reveal>

      <Reveal>
        <AboutMe />
      </Reveal>

      <Reveal>
        <Skills />
      </Reveal>

      <Reveal>
        <Contato />
      </Reveal>

      <Footer />
    </>
  );
}

export default App;
