import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Formats from '@/components/Formats';
import Evenings from '@/components/Evenings';
import TurnKey from '@/components/TurnKey';
import OwnScenario from '@/components/OwnScenario';
import Faq from '@/components/Faq';
import Contacts from '@/components/Contacts';
import Footer from '@/components/Footer';
import BookingDialog from '@/components/BookingDialog';
import { BookingProvider } from '@/hooks/use-booking';

const Index = () => (
  <BookingProvider>
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Formats />
        <Evenings />
        <TurnKey />
        <OwnScenario />
        <Faq />
        <Contacts />
      </main>
      <Footer />
      <BookingDialog />
    </div>
  </BookingProvider>
);

export default Index;
