import { MotionConfig } from 'framer-motion';
import About from './components/About';
import AmbientBackground from './components/AmbientBackground';
import Contact from './components/Contact';
import Education from './components/Education';
import Experience from './components/Experience';
import Footer from './components/Footer';
import Hero from './components/Hero';
import FloatingMascot from './components/LittleBoyMascot';
import Navbar from './components/Navbar';
import Projects from './components/Projects';
import ScrollProgress from './components/ScrollProgress';
import Services from './components/Services';
import Skills from './components/Skills';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#f8f9fc] text-[#0f172a]">
        <ScrollProgress />
        <AmbientBackground />
        <Navbar />
        <main className="relative z-10">
          <Hero />
          <About />
          <Skills />
          <Services />
          <Projects />
          <Experience />
          <Education />
          <Contact />
        </main>
        <Footer />
        <FloatingMascot />
      </div>
    </MotionConfig>
  );
}
