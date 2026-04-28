import { useState, useEffect, Suspense, lazy } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import LandingHero from '../components/LandingHero';
import Footer from '../components/Footer';

const StatsPreviewRow = lazy(() => import('../components/StatsPreviewRow'));

const STATS = [
  { id: 'campaigns', icon: 'Megaphone', label: 'Total Campaigns', value: '12,400+' },
  { id: 'comments', icon: 'MessageCircle', label: 'Comments Processed', value: '3.2M+' },
  { id: 'active', icon: 'Zap', label: 'Active Campaigns', value: '8,900+' },
];

function CTAModal({ isOpen, onClose }) {
  const XIcon = Icons?.X || Icons.HelpCircle;
  const SparkleIcon = Icons?.Sparkles || Icons.HelpCircle;

  useEffect(() => {
    if (!isOpen) return;
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="fixed inset-0 z-50 flex items-center justify-center px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Early Access Modal"
          onClick={(e) => { if (e.currentTarget === e.target) onClose(); }}
        >
          <div className="absolute inset-0 bg-[#0f1020]/80 backdrop-blur-sm" />
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="relative z-10 w-full max-w-sm rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 flex flex-col items-center text-center shadow-2xl"
          >
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-indigo-500/10 to-transparent pointer-events-none" />
            <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-indigo-400/15 pointer-events-none" />
            <button
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-4 right-4 z-20 flex items-center justify-center w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-white/60 hover:text-white transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-400/60"
            >
              <XIcon size={14} strokeWidth={2} />
            </button>
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.1, ease: 'easeOut' }}
              className="relative z-10 mb-5 flex items-center justify-center w-12 h-12 rounded-2xl bg-indigo-500/20 border border-indigo-400/30"
            >
              <SparkleIcon className="w-5 h-5 text-indigo-300" strokeWidth={1.5} />
            </motion.div>
            <h2 className="relative z-10 font-inter font-bold text-2xl text-white leading-tight tracking-tight antialiased">
              Early Access
            </h2>
            <p className="relative z-10 mt-2 font-inter text-sm text-indigo-200/70 antialiased leading-relaxed">
              Early access sign-up is coming soon. Drop your email below and we&apos;ll notify you the moment doors open.
            </p>
            <div className="relative z-10 mt-6 w-full px-1 py-3 rounded-xl bg-indigo-500/10 border border-indigo-400/20 flex items-center justify-center gap-2">
              <Icons.Clock size={14} className="text-indigo-400 flex-shrink-0" strokeWidth={1.75} />
              <span className="font-inter text-xs font-semibold text-indigo-300 tracking-wide uppercase">
                Launching Soon
              </span>
            </div>
            <button
              onClick={onClose}
              className="relative z-10 mt-5 w-full py-3 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white font-inter font-semibold text-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 focus:ring-offset-transparent"
            >
              Got it
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function StatsSection() {
  return (
    <section
      aria-label="Product statistics"
      className="relative w-full flex justify-center px-6 pb-28"
    >
      <div className="w-full max-w-[600px]">
        <Suspense
          fallback={
            <div className="w-full flex flex-col md:flex-row gap-4">
              {STATS.map((s) => (
                <div
                  key={s.id}
                  className="flex flex-1 h-[72px] rounded-2xl border border-indigo-500/20 bg-white/5 backdrop-blur-md animate-pulse"
                />
              ))}
            </div>
          }
        >
          <StatsPreviewRow stats={STATS} />
        </Suspense>
      </div>
    </section>
  );
}

function Landing() {
  const [modalOpen, setModalOpen] = useState(false);

  const handleCTA = () => setModalOpen(true);
  const handleCloseModal = () => setModalOpen(false);
  const handleNavigate = (_route) => {};

  return (
    <div className="relative min-h-screen w-full bg-[#0f1020] flex flex-col overflow-x-hidden">
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-[#18192d] via-[#1a1d3a] to-[#0f1020]" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] rounded-full bg-indigo-600/8 blur-[140px]" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[400px] rounded-full bg-indigo-800/6 blur-[120px]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_10%,_rgba(99,102,241,0.07)_0%,_transparent_60%)]" />
      </div>

      <div className="relative z-30">
        <Header onNavigate={handleNavigate} />
      </div>

      <main className="relative z-10 flex flex-col flex-1">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="w-full"
        >
          <LandingHero onCTAClick={handleCTA} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
        >
          <StatsSection />
        </motion.div>
      </main>

      <div className="relative z-50">
        <Footer />
      </div>

      <CTAModal isOpen={modalOpen} onClose={handleCloseModal} />
    </div>
  );
}

export default Landing;
