import { useState, useEffect } from 'react';
import { MessageCircle } from 'lucide-react';
import Header from './sections/Header';
import Hero from './sections/Hero';
import About from './sections/About';
import Expertise from './sections/Expertise';
import Kaizen from './sections/Kaizen';
import Process from './sections/Process';
import Audit from './sections/Audit';
import Pricing from './sections/Pricing';
import Footer from './sections/Footer';

function App() {
  const [showFab, setShowFab] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowFab(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-50 text-slate-800 overflow-x-hidden">
      {/* Animated background blobs — CSS-driven, minimal JS */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute w-96 h-96 rounded-full bg-purple-300/30 blur-3xl animate-blob" style={{ top: '10%', left: '10%' }} />
        <div className="absolute w-80 h-80 rounded-full bg-blue-300/30 blur-3xl animate-blob animation-delay-2000" style={{ top: '40%', right: '5%' }} />
        <div className="absolute w-72 h-72 rounded-full bg-cyan-300/30 blur-3xl animate-blob animation-delay-4000" style={{ top: '70%', left: '30%' }} />
      </div>

      {/* Main content */}
      <div className="relative z-10">
        <Header />
        <main>
          <Hero />
          <About />
          <Expertise />
          <Kaizen />
          <Process />
          <Audit />
          <Pricing />
        </main>
        <Footer />
      </div>

      {/* Floating Action Button — Telegram */}
      <a
        href="https://t.me/Abel121525"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Написать в Telegram"
        className={`fixed bottom-6 right-4 sm:right-6 z-50 flex items-center gap-2.5 pl-4 pr-5 py-3.5 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full shadow-lg shadow-purple-500/30 hover:shadow-xl hover:shadow-purple-500/40 transition-all duration-300 hover:-translate-y-1 ${
          showFab ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0 pointer-events-none'
        }`}
      >
        <MessageCircle className="w-5 h-5 flex-shrink-0" />
        <span className="text-sm font-semibold">Telegram</span>
      </a>
    </div>
  );
}

export default App;
