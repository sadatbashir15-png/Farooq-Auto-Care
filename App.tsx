
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import WhyChooseUs from './components/WhyChooseUs';
import Services from './components/Services';
import Offers from './components/Offers';
import Mission from './components/Mission';
import BookingContact from './components/BookingContact';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <About />
        <WhyChooseUs />
        <Services />
        <Offers />
        <Mission />
        <BookingContact />
      </main>
      <Footer />
    </div>
  );
};

export default App;
