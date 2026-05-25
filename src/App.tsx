import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Journey from './components/Journey';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Marquee from './components/Marquee';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    // Initial theme check
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      return savedTheme === 'dark';
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  return (
    /* FIXED: Removed manual bg-white / text classes that fought your custom index.css.
      Now it allows the background transition on the body to shine through seamlessly,
      while retaining text coloring handled cleanly by your styles.
    */
    <div className="min-h-screen overflow-hidden">
      
      {/* Sticky Navigation */}
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      {/* Main Portfolio Sections */}
      <main>
        <Hero />
        <Stats />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <Services />
        {/* <Testimonials /> */}
        <Marquee />
        <Contact />
      </main>

      {/* Footer & Back to top */}
      <Footer />

    </div>
  );
};

export default App;