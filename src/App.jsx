import Navbar from './components/Navbar';
import Hero from './pages/Hero';
import About from './pages/About';
import Features from './pages/Features';
import Reviews from './pages/Reviews';
import CTA from './components/CTA';
import Footer from './components/Footer';
import { BookingProvider } from './context/BookingContext';
import BookingModal from './components/BookingModal';

function App() {
  return (
    <BookingProvider>
      <Navbar />
      <Hero />
      <About />
      <Features />
      <Reviews />
      <CTA />
      <Footer />
      <BookingModal />
    </BookingProvider>
  );
}

export default App;
