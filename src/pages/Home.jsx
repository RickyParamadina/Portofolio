import Hero from '../sections/Hero';
import About from '../sections/About';
import Skills from '../sections/Skills';
import Projects from '../sections/Projects';
import Experience from '../sections/Experience';
import Certifications from '../sections/Certifications';
import Gallery from '../sections/Gallery';
import Contact from '../sections/Contact';

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Certifications />
      <Gallery />
      <Contact />
    </main>
  );
}
