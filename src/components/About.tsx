import React from 'react';
import { User, Cpu } from 'lucide-react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  const skills = [
    { name: 'JavaScript', color: 'bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20' },
    // { name: 'TypeScript', color: 'bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20' },
    { name: 'React', color: 'bg-sky-500/10 text-sky-700 dark:text-sky-400 border-sky-500/20' },
    // { name: 'Next.js', color: 'bg-slate-800/10 text-slate-800 dark:text-slate-200 border-slate-800/20 dark:border-slate-700' },
    { name: 'Node.js', color: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/20' },
    { name: 'MongoDB', color: 'bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20' },
    { name: 'Tailwind CSS', color: 'bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 border-cyan-500/20' },
    { name: 'Git', color: 'bg-orange-500/10 text-orange-700 dark:text-orange-400 border-orange-500/20' },
    // { name: 'Docker', color: 'bg-sky-600/10 text-sky-700 dark:text-sky-300 border-sky-600/20' },
    // { name: 'Figma', color: 'bg-purple-500/10 text-purple-700 dark:text-purple-400 border-purple-500/20' },
  ];

  const floatingBadges = [
    { icon: '⚛️', name: 'React', position: 'top-4 left-4', delay: 0 },
    { icon: '🔷', name: 'TypeScript', position: 'bottom-8 right-2', delay: 1.2 },
    { icon: '🚀', name: 'Next.js', position: 'bottom-4 left-6', delay: 0.6 },
  ];

  return (
    <section id="about" className="py-20 bg-slate-50/20 dark:bg-slate-900/5 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-80 h-80 radial-glow rounded-full -z-10 blur-3xl opacity-30"></div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Avatar & Orbiting badging */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
              className="relative w-64 h-64 sm:w-76 sm:h-76 md:w-80 md:h-80"
            >
              {/* Outer decorative ring */}
              <div className="absolute inset-0 rounded-3xl border border-slate-200/50 dark:border-slate-800/40 rotate-6 scale-102 -z-10 animate-pulse-glow"></div>
              
              {/* Avatar Box */}
              <div className="w-full h-full rounded-3xl overflow-hidden border-2 border-slate-200 dark:border-slate-800 bg-gradient-to-br from-brand-100 to-sky-100/35 dark:from-slate-900 dark:to-slate-800 shadow-xl relative z-10">
                <img
                  src="/assets/about_avatar.png"
                  alt="Arjun profile"
                  className="w-full h-full object-cover object-center scale-105"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>

              {/* Floating tech badges */}
              {floatingBadges.map((badge, idx) => (
                <motion.div
                  key={idx}
                  className={`absolute ${badge.position} px-3 py-1.5 rounded-full glass-card border border-white/60 dark:border-slate-800/60 shadow-md text-xs font-semibold flex items-center space-x-1.5 z-20`}
                  animate={{ y: [0, -6, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 3 + idx,
                    ease: 'easeInOut',
                    delay: badge.delay,
                  }}
                >
                  <span>{badge.icon}</span>
                  <span className="text-slate-800 dark:text-slate-200">{badge.name}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: About Content */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
            {/* Tag */}
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-50 dark:bg-brand-950/20 border border-brand-100/50 dark:border-brand-900/30">
              <User size={14} className="text-brand-650 dark:text-brand-400" />
              <span className="text-xs font-bold text-brand-700 dark:text-brand-400 tracking-wide uppercase">
                About Me
              </span>
            </div>

            {/* Title */}
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-slate-900 dark:text-white leading-tight">
              Turning ideas into real, scalable digital solutions.
            </h2>

            {/* Paragraphs */}
            <div className="space-y-4 text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
              <p>
                I am a passionate Computer Science graduate specialized in developing modern web architectures. I enjoy solving complex structural challenges and crafting clean, smooth, user-focused web products that enhance user engagement.
              </p>
              <p>
                From interactive frontend visual components to modular APIs and databases, I strive to write well-documented, testable code optimized for performance, scalability, and long-term maintainability.
              </p>
            </div>

            {/* Tech Chips */}
            <div className="flex flex-wrap gap-2 pt-2">
              {skills.map((skill, index) => (
                <motion.span
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  className={`px-3 py-1.5 rounded-xl border text-xs font-semibold tracking-wide cursor-default transition-transform ${skill.color}`}
                >
                  {skill.name}
                </motion.span>
              ))}
            </div>

            {/* More Details Action */}
            <div className="pt-4">
              <a
                href="#skills"
                className="px-5 py-3 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-brand-600 to-sky-500 hover:shadow-lg hover:shadow-brand-500/25 active:scale-98 transition-all flex items-center space-x-2 cursor-pointer"
              >
                <span>My Tech Universe</span>
                <Cpu size={16} />
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
