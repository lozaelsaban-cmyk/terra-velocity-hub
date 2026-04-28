import { useState } from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

export default function Header({ onNavigate }) {
  const [isHovered, setIsHovered] = useState(false);

  const SparkleIcon = Icons?.Sparkles || Icons.HelpCircle;

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-30 px-5 py-2 shadow-md"
      style={undefined}
    >
      <div
        className="absolute inset-0 bg-[#18192d]/80 backdrop-blur-xl border-b border-white/5"
      />

      <div className="relative max-w-screen-xl mx-auto flex items-center justify-between">

        <motion.button
          onClick={() => onNavigate && onNavigate('/')}
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="flex items-center gap-2 focus:outline-none group"
          aria-label="stellar-spark-app home"
        >
          <span className="flex items-center justify-center w-8 h-8 rounded-xl bg-indigo-500/20 border border-indigo-400/30">
            <SparkleIcon size={16} className="text-indigo-400" />
          </span>
          <span className="font-inter text-xl font-semibold tracking-tight text-white group-hover:text-indigo-300 transition-colors duration-200">
            stellar
            <span className="text-indigo-400">spark</span>
          </span>
        </motion.button>

        <motion.button
          onClick={() => onNavigate && onNavigate('/dashboard')}
          onHoverStart={() => setIsHovered(true)}
          onHoverEnd={() => setIsHovered(false)}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          aria-label="Go to Dashboard Pro"
          className="relative inline-flex items-center gap-2 px-5 py-2 rounded-full font-inter text-sm font-semibold text-white bg-indigo-500 hover:bg-indigo-400 border border-indigo-400/40 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-400/60 focus:ring-offset-2 focus:ring-offset-transparent"
        >
          <motion.span
            animate={isHovered ? { opacity: 1, scale: 1.15 } : { opacity: 0.7, scale: 1 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 rounded-full bg-indigo-400/20 blur-md"
          />
          <span className="relative z-10">Dashboard</span>
          <span className="relative z-10 inline-flex items-center px-1.5 py-0.5 rounded-md bg-white/15 text-[10px] font-bold tracking-wide uppercase text-indigo-200">
            Pro
          </span>
        </motion.button>

      </div>
    </motion.header>
  );
}