import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { About } from './components/About';
import { Team } from './components/Team';
import { Events } from './components/Events';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <Hero />
        <Features />
        <About />
        <Team />
        <Events />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
