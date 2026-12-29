import { lazy, Suspense, useEffect, useState } from "react";
import Lenis from "lenis";
import { motion, useScroll, useSpring } from "framer-motion";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Hero } from "./sections/Hero";
import { Projects } from "./sections/Projects";
import { Contact } from "./sections/Contact";
import { Footer } from "./sections/Footer";
import { TechCarousel } from "./sections/TechCarousel";
import { About } from "./sections/About";
import { BeyondTheCode } from "./sections/BeyondTheCode";
import { Experience } from "./sections/Experience";
import Navbar from "./sections/Navbar";
import { ErrorBoundary } from "./components/ErrorBoundary";

const CommandPalette = lazy(() =>
  import("./components/CommandPalette").then((m) => ({ default: m.CommandPalette }))
);
const Me = lazy(() => import("./pages/Me").then((m) => ({ default: m.Me })));
const NotFound = lazy(() =>
  import("./pages/NotFound").then((m) => ({ default: m.NotFound }))
);

function Portfolio() {
  const [commandOpen, setCommandOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;
    if (prefersReducedMotion || isTouchDevice) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="font-sans bg-obsidian deck-grid-bg text-ice min-h-screen relative overflow-x-hidden">
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cobalt via-electric to-mint origin-left z-50"
      />

      <Navbar onOpenCommand={() => setCommandOpen(true)} />
      {commandOpen && (
        <Suspense fallback={null}>
          <CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} />
        </Suspense>
      )}

      <main className="relative z-10 w-full">
        <ErrorBoundary><Hero /></ErrorBoundary>

        <div id="about" className="scroll-mt-16 border-t hairline">
          <ErrorBoundary><About /></ErrorBoundary>
        </div>

        <div id="experience" className="scroll-mt-16 border-t hairline">
          <ErrorBoundary><Experience /></ErrorBoundary>
        </div>

        <div id="beyond-code" className="scroll-mt-16 border-t hairline">
          <ErrorBoundary><BeyondTheCode /></ErrorBoundary>
        </div>

        <div id="projects" className="scroll-mt-16 border-t hairline">
          <ErrorBoundary><Projects /></ErrorBoundary>
        </div>

        <div id="skills" className="scroll-mt-16 border-t hairline">
          <ErrorBoundary><TechCarousel /></ErrorBoundary>
        </div>
        
        <div id="contact" className="scroll-mt-16 border-t hairline">
          <ErrorBoundary><Contact /></ErrorBoundary>
        </div>
      </main>

      <div className="relative z-10 border-t hairline">
        <ErrorBoundary><Footer /></ErrorBoundary>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Suspense fallback={<div className="min-h-screen bg-obsidian" />}>
        <Routes>
          <Route path="/" element={<Portfolio />} />
          <Route path="/me" element={<Me />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;
