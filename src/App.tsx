import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        
        {/* Simple CTA Section */}
        <section className="py-24 relative z-10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="glass-panel p-12 rounded-3xl bg-gradient-to-b from-surface to-background border-primary/20 relative overflow-hidden">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent"></div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">Ready to transform your body?</h2>
              <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">Join thousands of people crushing their fitness and nutrition goals with their own personal AI coach.</p>
              <button className="px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-primary to-secondary hover:opacity-90 rounded-full transition-all shadow-[0_0_30px_rgba(139,92,246,0.3)] hover:-translate-y-1">
                Start Your Free Trial
              </button>
              <p className="mt-4 text-sm text-gray-500">No credit card required. Setup your profile in 2 minutes.</p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
