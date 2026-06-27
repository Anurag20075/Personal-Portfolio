import React from 'react';
import { Code2, Layers, Server, Binary, Cpu, Terminal } from 'lucide-react';
import { motion } from 'framer-motion';

interface SkillArea {
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  tech: string[];
}

const Services: React.FC = () => {
  const skills: SkillArea[] = [
    {
      title: 'Frontend Engineering',
      description: 'Building highly responsive, accessible (a11y) web applications. Focused on component architecture, state management, and semantic SEO-ready markup.',
      icon: <Code2 className="w-5 h-5" />,
      color: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
      tech: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS'],
    },
    {
      title: 'Full-Stack Architecture',
      description: 'Architecting end-to-end features by coupling structured user interfaces with secure server layers, state synchronization, and robust error-handling pipelines.',
      icon: <Layers className="w-5 h-5" />,
      color: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
      tech: ['Next.js', 'Node.js', 'Express', 'PostgreSQL'],
    },
    {
      title: 'RESTful APIs & Backend',
      description: 'Designing scalable server-side architectures, secure API endpoints, and efficient middleware logic for data parsing, validation, and third-party integrations.',
      icon: <Server className="w-5 h-5" />,
      color: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400',
      tech: ['REST APIs', 'JWT Auth', 'Mongoose', 'Prisma'],
    },
    {
      title: 'Problem Solving & Logic',
      description: 'Deconstructing complex architectural bottlenecks into modular, maintainable algorithms. Focused on optimizing time/space complexity and defensive programming.',
      icon: <Binary className="w-5 h-5" />,
      color: 'bg-pink-500/10 text-pink-600 dark:text-pink-400',
      tech: ['Data Structures', 'Algorithms', 'Edge-Case Testing'],
    },
    {
      title: 'Local AI Integration',
      description: 'Implementing lightweight, intelligence-driven features like text processing, contextual search, and automation scripts directly into web workflows.',
      icon: <Cpu className="w-5 h-5" />,
      color: 'bg-violet-500/10 text-violet-600 dark:text-violet-400',
      tech: ['Ollama', 'LLMs', 'Prompt Engineering'],
    },
    {
      title: 'Performance & Optimization',
      description: 'Debugging and auditing application runtimes to slash bundle sizes, optimize DOM rendering tree node paths, and maximize Core Web Vitals scores.',
      icon: <Terminal className="w-5 h-5" />,
      color: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
      tech: ['Lighthouse', 'Lazy Loading', 'Code Splitting'],
    },
  ];

  return (
    <section id="expertise" className="py-20 bg-slate-50/10 dark:bg-slate-900/5 grid-bg">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 mb-4">
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300 tracking-wide uppercase">
              Expertise
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-slate-900 dark:text-white leading-tight">
            Technical Capabilities
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-3 text-sm sm:text-base">
            A look at my engineering stack and the core competencies I bring to a development team.
          </p>
        </div>

        {/* Capabilities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              whileHover={{ y: -4 }}
              className="p-6 rounded-2xl glass-card border border-white/50 text-left flex flex-col justify-between hover:shadow-md transition-all cursor-default group bg-white/40 dark:bg-slate-900/40 backdrop-blur-sm"
            >
              <div className="space-y-4">
                {/* Icon Container */}
                <div className={`w-fit p-3 rounded-xl ${skill.color} group-hover:scale-105 transition-transform shrink-0`}>
                  {skill.icon}
                </div>

                {/* Content */}
                <div className="space-y-2">
                  <h3 className="font-heading font-extrabold text-slate-950 dark:text-white text-lg">
                    {skill.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                    {skill.description}
                  </p>
                </div>
              </div>

              {/* Tech Badges */}
              <div className="flex flex-wrap gap-1.5 mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/60">
                {skill.tech.map((t, idx) => (
                  <span 
                    key={idx} 
                    className="text-[10px] font-medium tracking-wider px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;