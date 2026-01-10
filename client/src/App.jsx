import React, { useState, useRef } from 'react';
import Home from './pages/Home';
import LandingPage from './pages/Landing';
import DemoSection from './components/DemoSection';
import ScrollReveal from './components/ScrollReveal';
import Footer from './components/Footer';

function App() {
  const scrollToSimulation = () => {
    const element = document.getElementById('simulation');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="font-sans antialiased bg-slate-50">
      <LandingPage onStart={scrollToSimulation} />

      <ScrollReveal>
        <DemoSection />
      </ScrollReveal>

      <ScrollReveal>
        <div id="simulation">
          <Home />
        </div>
      </ScrollReveal>

      <Footer />
    </div>
  );
}

export default App;
