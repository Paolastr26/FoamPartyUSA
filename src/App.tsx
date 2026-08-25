import { LanguageProvider } from './context/LanguageContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Protocols from './components/Protocols';
import EventTypes from './components/EventTypes';
import PhotoMarquee from './components/PhotoMarquee';
import VideoSection from './components/VideoSection';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import SetupRequirements from './components/SetupRequirements';
import BookingForm from './components/BookingForm';
import EmailSubscribe from './components/EmailSubscribe';
import ContactCTA from './components/ContactCTA';
import OurPartners from './components/OurPartners';
import PrivacyPolicy from './components/PrivacyPolicy';
import Footer from './components/Footer';
import SplashIntro from './components/SplashIntro';
import FoamChatbot from './components/FoamChatbot';
import PromotionPopup from './components/PromotionPopup';

function App() {
  const isPrivacyPage = window.location.pathname.replace(/\/$/, '') === '/privacy';

  return (
    <LanguageProvider>
      <div className="min-h-screen" style={{ background: '#FAFAF7' }}>
        {!isPrivacyPage && <SplashIntro />}
        {!isPrivacyPage && <PromotionPopup />}
        <Navbar />
        <main>
          {isPrivacyPage ? (
            <PrivacyPolicy />
          ) : (
            <>
              <Hero />
              <Protocols />
              <EventTypes />
              <PhotoMarquee />
              <VideoSection />
              <Testimonials />
              <FAQ />
              <SetupRequirements />
              <BookingForm />
              <EmailSubscribe />
              <ContactCTA />
              <OurPartners />
            </>
          )}
        </main>
        <Footer />
        <FoamChatbot />
      </div>
    </LanguageProvider>
  );
}

export default App;
