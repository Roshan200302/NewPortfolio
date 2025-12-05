import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import ParallaxBackground from './components/ParallaxBackground';

function App() {
  return (
    // 1. Keep the base color here (bg-slate-950)
    <div className="bg-slate-950 min-h-screen relative selection:bg-cyan-500/30 selection:text-cyan-200">
      <Navbar />
      
      {/* 2. Background sits here */}
      <ParallaxBackground />

      {/* 3. Main content is transparent */}
      <main className="relative z-10">
        <Hero />
        <Skills />
        <Experience />
        <Projects />
        <Achievements />
        <Contact />
      </main>
    </div>
  );
}

export default App;