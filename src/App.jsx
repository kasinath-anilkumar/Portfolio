import { useEffect } from "react";
import Lenis from "lenis";

import Navbar from "./components/navbar/Navbar";
import Hero from "./components/hero/Hero";
import Projects from "./components/projects/Projects";
import Experience from "./components/experience/Experience";
import Skills from "./components/skills/Skills";
import Contact from "./components/contact/Contact";
import Footer from "./components/footer/Footer";
// import CursorGlow from "./components/common/CursorGlow";
import About from "./components/about/About";
import BackgroundGrid from "./components/common/BackgroundGrid";

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.5,
      smoothWheel: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, []);

  return (
  <div className="bg-[#050816] text-white overflow-x-hidden relative">
    <BackgroundGrid />

    <div className="relative z-10">
      <Navbar />

      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Contact />
      </main>

      <Footer />
    </div>
  </div>
);
}

export default App;