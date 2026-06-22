
import Header from './components/Header';
import Hero from './components/Hero';
import AboutUs from './components/AboutUs';
import WhyFinancialPlanning from './components/WhyFinancialPlanning';
import Calculator from './components/Calculator';
import Services from './components/Services';
import VisionQuote from './components/VisionQuote';
import ContactFooter from './components/ContactFooter';

function App() {
  return (
    <div className="font-sans antialiased text-gray-900 bg-white selection:bg-brand-rose selection:text-white">
      <Header />
      <main>
        <Hero />
        <AboutUs />
        <WhyFinancialPlanning />
        <Calculator />
        <Services />
        <VisionQuote />
      </main>
      <ContactFooter />
    </div>
  );
}

export default App;
