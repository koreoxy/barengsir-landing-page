import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import PosDemo from './components/PosDemo';
import FaqSection from './components/FaqSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-canvas text-ink flex flex-col justify-between selection:bg-primary/30 selection:text-ink">
      {/* Header Navigation */}
      <Header />

      {/* Main Content Layout */}
      <main className="flex-1">
        {/* Hero Banner Section */}
        <Hero />

        {/* Feature Grid Section */}
        <Features />

        {/* Interactive Cashier Mockup Demo */}
        <PosDemo />

        {/* FAQ Accordion Section */}
        <FaqSection />
      </main>

      {/* Footer Block */}
      <Footer />
    </div>
  );
}

export default App;
