import { LanguageProvider } from './context/LanguageContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Protocols from './components/Protocols';
import PhotoMarquee from './components/PhotoMarquee';
import VideoSection from './components/VideoSection';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import BookingForm from './components/BookingForm';
import EmailSubscribe from './components/EmailSubscribe';
import ContactCTA from './components/ContactCTA';
import OurPartners from './components/OurPartners';
import Footer from './components/Footer';
import SplashIntro from './components/SplashIntro';
import FoamChatbot from './components/FoamChatbot';

function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen" style={{ background: '#FAFAF7' }}>
        <SplashIntro />
        <Navbar />
        <main>
          <Hero />
          <Protocols />
          <PhotoMarquee />
          <VideoSection />
          <Testimonials />
          <FAQ />
          <BookingForm />
          <EmailSubscribe />
          <ContactCTA />
          <OurPartners />
        </main>
        <Footer />
        <FoamChatbot />
      </div>
    </LanguageProvider>
  );
}

export default App;
