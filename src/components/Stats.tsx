import React from 'react';
import { Rocket, ShieldCheck, GitMerge, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';

const Stats: React.FC = () => {
  const stats = [
    {
      value: '25+',
      label: 'Projects Completed',
      icon: <Rocket className="w-6 h-6 text-brand-500" />,
      color: 'from-blue-500/10 to-brand-500/10',
    },
    {
      value: '50+',
      label: 'Technologies Learned',
      icon: <ShieldCheck className="w-6 h-6 text-emerald-500" />,
      color: 'from-emerald-500/10 to-teal-500/10',
    },
    {
      value: '1.2K+',
      label: 'GitHub Contributions',
      icon: <GitMerge className="w-6 h-6 text-sky-500" />,
      color: 'from-sky-500/10 to-cyan-500/10',
    },
    {
      value: '4+',
      label: 'Years of Learning',
      icon: <BookOpen className="w-6 h-6 text-indigo-500" />,
      color: 'from-indigo-500/10 to-violet-500/10',
    },
  ];

  return (
    <section className="py-12 bg-slate-50/30 dark:bg-slate-900/10 border-y border-slate-100 dark:border-slate-800/80">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="p-6 rounded-2xl glass-card border border-white/50 flex flex-col sm:flex-row items-center text-center sm:text-left space-y-4 sm:space-y-0 sm:space-x-4 cursor-default shadow-sm hover:shadow-md transition-all duration-300"
            >
              {/* Icon Container */}
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shrink-0`}>
                {stat.icon}
              </div>

              {/* Text Info */}
              <div className="flex flex-col">
                <span className="text-2xl sm:text-3xl font-heading font-extrabold text-slate-850 dark:text-white leading-tight">
                  {stat.value}
                </span>
                <span className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium mt-0.5">
                  {stat.label}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
