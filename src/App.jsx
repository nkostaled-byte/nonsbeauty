import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Looks from './components/Looks.jsx';
import Services from './components/Services.jsx';
import Booking from './components/Booking.jsx';
import Footer from './components/Footer.jsx';
import { useReveal } from './hooks.js';

export default function App() {
  useReveal();
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Looks />
        <Services />
        <Booking />
      </main>
      <Footer />
    </>
  );
}
