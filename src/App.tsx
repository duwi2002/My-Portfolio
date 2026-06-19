import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Research from './components/Research';
import Timeline from './components/Timeline';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <div className="bg-grid">
        <div className="bg-grid-lines" />
        <div className="bg-orb bg-orb--top" />
        <div className="bg-orb bg-orb--bottom" />
        <div className="bg-orb bg-orb--mid" />
      </div>

      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Research />
        <Timeline />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;
