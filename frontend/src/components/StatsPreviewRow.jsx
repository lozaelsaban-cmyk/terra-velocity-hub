import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const tileVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: 'easeOut',
    },
  },
};

const defaultStats = [
  {
    id: 'campaigns',
    icon: 'Megaphone',
    label: 'Total Campaigns',
    value: '12,400+',
  },
  {
    id: 'comments',
    icon: 'MessageCircle',
    label: 'Comments Processed',
    value: '3.2M+',
  },
  {
    id: 'active',
    icon: 'Zap',
    label: 'Active Campaigns',
    value: '8,900+',
  },
];

function StatTile({ stat }) {
  const IconComponent = Icons[stat.icon] || Icons.HelpCircle;

  return (
    <motion.div
      variants={tileVariants}
      whileHover={{ scale: 1.03, transition: { duration: 0.2, ease: 'easeOut' } }}
      className="flex flex-1 items-center gap-4 rounded-2xl border border-indigo-500/30 bg-white/5 backdrop-blur-md px-5 py-4 shadow-[0_0_18px_0_rgba(99,102,241,0.08)] hover:shadow-[0_0_28px_0_rgba(99,102,241,0.18)] hover:border-indigo-400/50 transition-all duration-200 cursor-default min-w-0"
    >
      <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20">
        <IconComponent size={20} className="text-indigo-400" strokeWidth={1.75} />
      </div>
      <div className="flex flex-col min-w-0">
        <span className="font-inter text-xs font-semibold text-white/50 uppercase tracking-widest leading-tight truncate">
          {stat.label}
        </span>
        <span className="font-inter text-2xl font-bold text-indigo-200 leading-snug tracking-tight">
          {stat.value}
        </span>
      </div>
    </motion.div>
  );
}

function StatsPreviewRow({ stats }) {
  const resolvedStats = Array.isArray(stats) && stats.length > 0 ? stats : defaultStats;

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="w-full flex flex-col md:flex-row gap-4"
      role="list"
      aria-label="Product statistics preview"
    >
      {resolvedStats.map((stat) => (
        <div key={stat.id} role="listitem" className="flex flex-1 min-w-0">
          <StatTile stat={stat} />
        </div>
      ))}
    </motion.div>
  );
}

export default StatsPreviewRow;
