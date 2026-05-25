import React from 'react';
import { Calendar, GraduationCap, Briefcase, UserCheck, Star, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

interface TimelineItem {
  year: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const Journey: React.FC = () => {
  const timelineData: TimelineItem[] = [
    {
      year: '2020',
      title: 'Started Coding',
      description: 'Began my programming journey with HTML, CSS, and JavaScript. Fell in love with creating logic on the screen.',
      icon: <Star className="w-5 h-5" />,
    },
    {
      year: '2021',
      title: 'Computer Science',
      description: 'Started my CS degree and learned data structures, core algorithms, databases, and structural coding practices.',
      icon: <GraduationCap className="w-5 h-5" />,
    },
    {
      year: '2022',
      title: 'First Internship',
      description: 'Worked as a Frontend developer intern at a product-based company, contributing to customer-facing user flows.',
      icon: <Briefcase className="w-5 h-5" />,
    },
    {
      year: '2023',
      title: 'Freelancing',
      description: 'Started freelance contract work, collaborating with global clients on bespoke landing pages and administrative UIs.',
      icon: <UserCheck className="w-5 h-5" />,
    },
    {
      year: '2024',
      title: 'Full Stack Developer',
      description: 'Began building complex full stack projects, creating robust APIs, and integrating artificial intelligence helpers.',
      icon: <Sparkles className="w-5 h-5" />,
    },
    {
      year: '2024+',
      title: 'Future Goals',
      description: 'Continuing to learn, design systems, construct scalable SaaS, and make a positive impact in the web universe.',
      icon: <Calendar className="w-5 h-5" />,
    },
  ];

  return (
    <section id="journey" className="py-20 relative overflow-hidden">
      <div className="absolute top-1/2 right-1/4 w-80 h-80 radial-glow rounded-full -z-10 blur-3xl opacity-30"></div>

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-50 dark:bg-brand-950/20 border border-brand-100/50 dark:border-brand-900/30 mb-4">
            <Calendar size={14} className="text-brand-650 dark:text-brand-400" />
            <span className="text-xs font-bold text-brand-700 dark:text-brand-400 tracking-wide uppercase">
              My Journey
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-slate-900 dark:text-white leading-tight">
            Learning. Building. Growing.
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-3 text-sm sm:text-base">
            An overview of my professional timeline and milestone achievements over the years.
          </p>
        </div>

        {/* Timeline Desktop (Horizontal scrolling or flex wrapper) */}
        <div className="hidden lg:block relative py-12">
          {/* Connector Line */}
          <div className="absolute top-1/2 left-0 right-0 h-0.5 border-t-2 border-dashed border-slate-200 dark:border-slate-800 -translate-y-1/2 z-0"></div>

          <div className="grid grid-cols-6 gap-6 relative z-10">
            {timelineData.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: index % 2 === 0 ? 30 : -30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="flex flex-col items-center group"
              >
                {/* Odd/Even layout helper */}
                {index % 2 === 0 ? (
                  <>
                    {/* Content Card (Top) */}
                    <div className="p-5 rounded-2xl glass-card border border-white/50 w-full mb-8 relative text-center hover:shadow-md transition-shadow">
                      <span className="font-heading font-extrabold text-brand-650 dark:text-brand-400 text-sm">{item.year}</span>
                      <h3 className="font-heading font-bold text-slate-900 dark:text-white text-base mt-1 leading-tight">{item.title}</h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">{item.description}</p>
                      {/* Arrow Down indicator */}
                      <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-5 h-5 bg-white dark:bg-slate-900 border-r border-b border-slate-200/50 dark:border-slate-800/40 rotate-45 z-0"></div>
                    </div>

                    {/* Timeline Node */}
                    <div className="w-10 h-10 rounded-full bg-white dark:bg-slate-900 border-4 border-brand-500 hover:border-brand-600 flex items-center justify-center text-brand-550 shadow-md shadow-brand-500/10 cursor-pointer z-10 transition-colors">
                      {item.icon}
                    </div>
                  </>
                ) : (
                  <>
                    {/* Timeline Node */}
                    <div className="w-10 h-10 rounded-full bg-white dark:bg-slate-900 border-4 border-sky-400 hover:border-sky-500 flex items-center justify-center text-sky-500 shadow-md shadow-sky-500/10 cursor-pointer z-10 transition-colors">
                      {item.icon}
                    </div>

                    {/* Content Card (Bottom) */}
                    <div className="p-5 rounded-2xl glass-card border border-white/50 w-full mt-8 relative text-center hover:shadow-md transition-shadow">
                      {/* Arrow Up indicator */}
                      <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-5 h-5 bg-white dark:bg-slate-900 border-l border-t border-slate-200/50 dark:border-slate-800/40 rotate-45 z-0"></div>
                      <span className="font-heading font-extrabold text-sky-500 dark:text-sky-400 text-sm">{item.year}</span>
                      <h3 className="font-heading font-bold text-slate-900 dark:text-white text-base mt-1 leading-tight">{item.title}</h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">{item.description}</p>
                    </div>
                  </>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Timeline Mobile (Vertical layout) */}
        <div className="lg:hidden relative py-6">
          {/* Connector Line */}
          <div className="absolute top-0 bottom-0 left-6 w-0.5 border-l-2 border-dashed border-slate-200 dark:border-slate-800 z-0"></div>

          <div className="space-y-8 relative z-10">
            {timelineData.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-start space-x-6"
              >
                {/* Timeline Node */}
                <div className={`w-12 h-12 rounded-full bg-white dark:bg-slate-900 border-4 ${
                  index % 2 === 0 ? 'border-brand-500 text-brand-600' : 'border-sky-400 text-sky-500'
                } flex items-center justify-center shrink-0 shadow-md shadow-slate-200/50 dark:shadow-none`}>
                  {item.icon}
                </div>

                {/* Content Card */}
                <div className="p-5 rounded-2xl glass-card border border-white/50 text-left flex-grow hover:shadow-sm transition-shadow">
                  <span className={`font-heading font-extrabold text-sm ${index % 2 === 0 ? 'text-brand-650 dark:text-brand-400' : 'text-sky-500'}`}>{item.year}</span>
                  <h3 className="font-heading font-bold text-slate-900 dark:text-white text-base mt-1">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Journey;
