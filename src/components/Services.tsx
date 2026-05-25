import React from 'react';
import { Briefcase, Laptop, Database, Brain, Zap, Layout } from 'lucide-react';
import { motion } from 'framer-motion';
import { FigmaIcon } from './SocialIcons';

interface Service {
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

const Services: React.FC = () => {
  const services: Service[] = [
    {
      title: 'Web Development',
      description: 'Developing high-fidelity responsive websites using modern JavaScript libraries. Optimized for clean layouts, SEO readiness, and accessible markup.',
      icon: <Laptop className="w-5 h-5 text-blue-500" />,
      color: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
    },
    {
      title: 'Full Stack Apps',
      description: 'Architecting complete products combining structured frontend designs with database nodes, local states, secure user systems, and background handlers.',
      icon: <Layout className="w-5 h-5 text-emerald-500" />,
      color: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
    },
    {
      title: 'API Development',
      description: 'Building RESTful server-side codebases using Node frameworks. Specialized in writing secure endpoints, data parsing logic, and third-party integrations.',
      icon: <Database className="w-5 h-5 text-indigo-500" />,
      color: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400',
    },
    {
      title: 'UI/UX Design',
      description: 'Designing interactive web interfaces inside Figma. Focused on creating design grids, consistent typographic systems, and intuitive layout navigations.',
      icon: <FigmaIcon className="w-5 h-5 text-pink-500" />,
      color: 'bg-pink-500/10 text-pink-600 dark:text-pink-400',
    },
    {
      title: 'AI Integration',
      description: 'Adding predictive, generative capabilities to business tools. Hooking up language models, text summarizers, chat workflows, and automation scripts.',
      icon: <Brain className="w-5 h-5 text-violet-500" />,
      color: 'bg-violet-500/10 text-violet-600 dark:text-violet-400',
    },
    {
      title: 'Performance Optimization',
      description: 'Audit existing sites to boost loading times, compress assets, optimize DOM render nodes, restructure queries, and increase Google Lighthouse scores.',
      icon: <Zap className="w-5 h-5 text-amber-500" />,
      color: 'bg-amber-500/10 text-amber-600 dark:text-amber-450',
    },
  ];

  return (
    <section id="services" className="py-20 bg-slate-50/10 dark:bg-slate-900/5 grid-bg">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-50 dark:bg-brand-950/20 border border-brand-100/50 dark:border-brand-900/30 mb-4">
            <Briefcase size={14} className="text-brand-650 dark:text-brand-400" />
            <span className="text-xs font-bold text-brand-700 dark:text-brand-400 tracking-wide uppercase">
              Services
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-slate-900 dark:text-white leading-tight">
            How I Can Help You
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-3 text-sm sm:text-base">
            Providing tailored web solutions that translate complex architectural processes into simple digital assets.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              whileHover={{ y: -5 }}
              className="p-6 rounded-2xl glass-card border border-white/50 text-left flex flex-col items-start space-y-4 hover:shadow-md transition-shadow cursor-default group"
            >
              {/* Icon Container */}
              <div className={`p-3 rounded-xl ${service.color} group-hover:scale-105 transition-transform shrink-0`}>
                {service.icon}
              </div>

              {/* Content */}
              <div className="space-y-2">
                <h3 className="font-heading font-extrabold text-slate-950 dark:text-white text-lg">
                  {service.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;
