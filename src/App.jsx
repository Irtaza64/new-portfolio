import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Speciality from './components/Speciality';
import About from './components/About';
import Skills from './components/Services';
import Portfolio from './components/Portfolio';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-background text-white">
      <Navbar />
      <main>
        <Hero />
        <Speciality />
        <About />
        <Skills />
        <Portfolio />
      </main>
      <Footer />
    </div>
  );
}

export default App;
