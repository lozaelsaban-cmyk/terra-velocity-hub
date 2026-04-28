import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

function LandingHero({ onCTAClick }) {
  const ArrowRight = Icons?.ArrowRight || Icons.HelpCircle;
  const Zap = Icons?.Zap || Icons.HelpCircle;

  return (
    <section
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-gray-900"
      aria-label="Hero section"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#18192d] via-[#1e2048] to-[#0f1020] pointer-events-none" />

      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-indigo-600/10 blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-indigo-500/8 blur-[100px]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(99,102,241,0.06)_0%,_transparent_70%)]" />
      </div>

      <div className="relative z-10 w-full flex items-center justify-center px-6 md:px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="w-full max-w-xl md:max-w-xl sm:max-w-sm"
        >
          <div
            className="relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-10 md:p-12 flex flex-col items-center text-center shadow-2xl"
            style={undefined}
          >
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-indigo-500/8 to-transparent pointer-events-none" />
            <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-indigo-400/10 pointer-events-none" />

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' }}
              className="relative z-10 mb-6 flex items-center justify-center w-12 h-12 rounded-2xl bg-indigo-500/20 border border-indigo-400/30"
            >
              <Zap className="w-6 h-6 text-indigo-300" strokeWidth={1.5} />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
              className="relative z-10 font-inter font-bold text-4xl md:text-5xl text-white leading-tight tracking-tight drop-shadow-lg antialiased"
            >
              Turn Comments Into
              <span className="block text-indigo-300 mt-1">Conversations</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45, ease: 'easeOut' }}
              className="relative z-10 mt-3 font-inter font-normal text-lg text-indigo-300 antialiased"
            >
              Instagram Comment-to-DM Automation
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55, ease: 'easeOut' }}
              className="relative z-10 my-5 font-inter font-semibold text-base text-indigo-200 antialiased max-w-sm"
            >
              Automatically send personalized DMs to every user who comments on your posts — instantly, at scale, with zero effort.
            </motion.p>

            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7, ease: 'easeOut' }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              onClick={onCTAClick}
              aria-label="Get early access to Stellar Spark"
              className="relative z-10 mt-3 inline-flex items-center gap-2 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white font-inter font-semibold text-base py-4 px-10 shadow-lg shadow-indigo-900/40 hover:shadow-indigo-700/50 transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 focus:ring-offset-transparent antialiased"
            >
              Get Early Access
              <ArrowRight className="w-4 h-4" strokeWidth={2} />
            </motion.button>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.9, ease: 'easeOut' }}
              className="relative z-10 mt-5 font-inter text-sm text-white/30 antialiased"
            >
              No credit card required &middot; Free to start
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default LandingHero;
