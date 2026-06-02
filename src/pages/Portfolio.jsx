import React from 'react';
import Home from '../components/Home';
import About from '../components/About';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Achievements from '../components/Achievements';
import Certifications from '../components/Certifications';
import Resume from '../components/Resume';
import Contact from '../components/Contact';

export default function Portfolio() {
  return (
    <div className="relative">
      <Home />
      <About />
      <Skills />
      <Projects />
      <Achievements />
      <Certifications />
      <Resume />
      <Contact />
    </div>
  );
}
