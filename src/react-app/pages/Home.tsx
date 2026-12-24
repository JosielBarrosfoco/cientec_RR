import Header from '@/react-app/components/Header';
import Hero from '@/react-app/components/Hero';
import About from '@/react-app/components/About';
import Services from '@/react-app/components/Services';
import Awards from '@/react-app/components/Awards';
import Future from '@/react-app/components/Future';
import Team from '@/react-app/components/Team';
import Evidence from '@/react-app/components/Evidence';
import Partners from '@/react-app/components/Partners';
import Participate from '@/react-app/components/Participate';
import Contact from '@/react-app/components/Contact';
import Footer from '@/react-app/components/Footer';
import WhatsAppButton from '@/react-app/components/WhatsAppButton';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main id="conteudo">
        <Hero />
        <About />
        <Services />
        <Evidence />
        <Awards />
        <Future />
        <Team />
        <Partners />
        <Participate />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
