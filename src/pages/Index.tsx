import { ThemeProvider } from '@/hooks/useTheme';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import HowWeWork from '@/components/HowWeWork';
import WhyTrustUs from '@/components/WhyTrustUs';
import FinalCTA from '@/components/FinalCTA';
import Footer from '@/components/Footer';
import CookieConsent from '@/components/CookieConsent';
import LineaSeparadora from '@/components/LineaSeparadora';
import Loader from '@/components/Loader';
import ChatLauncher from '@/components/ChatLauncher';

const Index = () => {

  return (
    <ThemeProvider defaultTheme="dark">
      <div className="min-h-screen bg-background text-foreground">
        <Loader />
        <Header />

        <main role="main">
          <section id="hero">
            <Hero />
          </section>

          <section id="services" aria-label="Servicios de CalexIA">
            <Services />
          </section>

          <section id="how-we-work" aria-label="Cómo trabajamos">
            <HowWeWork />
          </section>

          <section id="why-trust-us" aria-label="Por qué confiar en nosotros">
            <WhyTrustUs />
          </section>

          <section id="final-cta" aria-label="Contáctanos">
            <FinalCTA />
          </section>
        </main>

        <footer role="contentinfo">
          <Footer />
        </footer>

        <CookieConsent />
        <ChatLauncher/>
      </div>
    </ThemeProvider>
  );
};

export default Index;