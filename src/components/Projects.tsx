import React from 'react';
import { Briefcase, ExternalLink, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { GithubIcon } from './SocialIcons';

interface Project {
  title: string;
  description: string;
  image: string;
  tags: string[];
  githubUrl: string;
  liveUrl: string;
}

const Projects: React.FC = () => {
  const projects: Project[] = [
    {
      title: 'SaaS Analytics Dashboard',
      description: 'Real-time analytics dashboard for SaaS products, displaying active user tracking, metrics widgets, customizable graphs, and billing transaction flows.',
      image: '/assets/saas_dashboard.png',
      tags: ['Next.js', 'Tailwind CSS', 'TypeScript', 'Recharts'],
      githubUrl: 'https://github.com',
      liveUrl: 'https://demo.com',
    },
    {
      title: 'AI Content Generator',
      description: 'AI-powered writing helper and template content generator. Leverages OpenAI models to compose marketing copies, blogs, and summarize reports.',
      image: '/assets/ai_generator.png',
      tags: ['Next.js', 'OpenAI API', 'Tailwind CSS', 'Framer Motion'],
      githubUrl: 'https://github.com',
      liveUrl: 'https://demo.com',
    },
    {
      title: 'E-Commerce Platform',
      description: 'A full-stack premium online storefront with product cataloging, secure shopping cart state management, checkout processes, and administrative dashboards.',
      image: '/assets/ecommerce_platform.png',
      tags: ['Next.js', 'MongoDB', 'Stripe', 'Redux Toolkit'],
      githubUrl: 'https://github.com',
      liveUrl: 'https://demo.com',
    },
  ];

  return (
    <section id="projects" className="py-20 bg-slate-50/20 dark:bg-slate-900/5 grid-bg">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-50 dark:bg-brand-950/20 border border-brand-100/50 dark:border-brand-900/30 mb-4">
            <Briefcase size={14} className="text-brand-650 dark:text-brand-400" />
            <span className="text-xs font-bold text-brand-700 dark:text-brand-400 tracking-wide uppercase">
              Featured Projects
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-slate-900 dark:text-white leading-tight">
            Things I've Built
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-3 text-sm sm:text-base">
            A curated list of web applications and tools that demonstrate my programming expertise and visual alignment.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ y: -6 }}
              className="group rounded-3xl overflow-hidden glass-card border border-slate-200/50 dark:border-slate-800/40 flex flex-col h-full hover:shadow-xl transition-all duration-300 bg-white/40 dark:bg-slate-900/20"
            >
              {/* Project Image Container */}
              <div className="relative aspect-video overflow-hidden border-b border-slate-200/45 dark:border-slate-800/30 bg-slate-100 dark:bg-slate-950/50">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-top group-hover:scale-104 transition-transform duration-500"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              {/* Project Details */}
              <div className="p-6 flex flex-col flex-grow text-left space-y-4">
                
                {/* Title */}
                <h3 className="font-heading font-extrabold text-lg text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-xs sm:text-sm text-slate-555 text-slate-500 dark:text-slate-400 leading-relaxed flex-grow">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/50 dark:border-slate-800 text-[10px] sm:text-xs font-semibold text-slate-600 dark:text-slate-350"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Actions (GitHub & Demo) */}
                <div className="flex items-center space-x-3 pt-4 border-t border-slate-100/50 dark:border-slate-850/50">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-650 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white font-semibold text-xs sm:text-sm flex items-center justify-center space-x-1.5 transition-colors cursor-pointer"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>
                  
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-brand-600 to-sky-500 hover:shadow-md hover:shadow-brand-500/15 text-white font-semibold text-xs sm:text-sm flex items-center justify-center space-x-1.5 transition-all cursor-pointer"
                  >
                    <span>Live Demo</span>
                    <ExternalLink size={14} />
                  </a>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Projects Button */}
        <div className="flex justify-center mt-12">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-605 dark:text-slate-300 font-semibold hover:border-brand-500/50 hover:text-brand-600 dark:hover:text-brand-400 bg-white/50 dark:bg-slate-900/10 hover:shadow-sm transition-all duration-200 cursor-pointer"
          >
            <span>View All Projects</span>
            <ArrowRight size={16} />
          </a>
        </div>

      </div>
    </section>
  );
};

export default Projects;
