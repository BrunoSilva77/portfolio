import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HeroSection from './sections/HeroSection';
import AboutSection from './sections/AboutSection';
import ProjectsSection from './sections/ProjectsSection';
import ExperienceSection from './sections/ExperienceSection';
import ContactSection from './sections/ContactSection';
import { useReveal } from './hooks/useReveal';

function App() {
  const pageRef = useReveal();

  return (
    <div ref={pageRef}>
      <Navbar />

      <main>
        <HeroSection />
        <hr className="section-divider" />
        <AboutSection />
        <hr className="section-divider" />
        <ProjectsSection />
        <hr className="section-divider" />
        <ExperienceSection />
        <hr className="section-divider" />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
