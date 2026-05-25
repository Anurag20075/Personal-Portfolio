import React from 'react';
import { Mail, Download, ArrowRight, CheckCircle, Briefcase, Award } from 'lucide-react';
import { motion } from 'framer-motion';
import { GithubIcon, LinkedinIcon, TwitterIcon } from './SocialIcons';

const Hero: React.FC = () => {
  const scrollToProjects = () => {
    const element = document.getElementById('projects');
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="relative min-h-screen pt-28 md:pt-36 flex items-center overflow-hidden grid-bg">
      {/* Background radial glows */}
      <div className="absolute top-24 left-1/4 w-96 h-96 radial-glow rounded-full -z-10 blur-3xl opacity-60"></div>
      <div className="absolute bottom-10 right-1/4 w-96 h-96 radial-glow rounded-full -z-10 blur-3xl opacity-40"></div>

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Content Column */}
        <div className="lg:col-span-7 flex flex-col items-start space-y-6 text-left">
          {/* Software Developer Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-brand-50/80 dark:bg-brand-950/30 border border-brand-100/50 dark:border-brand-900/30 shadow-sm"
          >
            <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse"></span>
            <span className="text-sm font-semibold text-brand-700 dark:text-brand-400 tracking-wide uppercase">
              Software Developer
            </span>
          </motion.div>

          {/* Heading */}
          <div className="space-y-4">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="text-4xl sm:text-5xl md:text-6xl font-heading font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1]"
            >
              Hi, I'm <span className="bg-gradient-to-r from-brand-600 to-sky-400 bg-clip-text text-transparent">Anurag Goyal</span>
            </motion.h1>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold text-slate-800 dark:text-slate-200"
            >
              I build scalable web experiences and modern digital products.
            </motion.h2>
          </div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="text-base sm:text-lg text-slate-600 dark:text-slate-450 leading-relaxed max-w-xl"
          >
            Computer Science graduate passionate about building clean, efficient, and impactful digital solutions with modern tech stacks. Focused on creating user-centric frontend interfaces and optimized backend systems.
          </motion.p>

          {/* Buttons CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="flex flex-wrap gap-4 pt-2"
          >
            <button
              onClick={scrollToProjects}
              className="px-6 py-3.5 rounded-2xl font-semibold text-white bg-gradient-to-r from-brand-600 to-sky-500 hover:shadow-lg hover:shadow-brand-500/25 active:scale-98 transition-all flex items-center space-x-2 cursor-pointer"
            >
              <span>View Projects</span>
              <ArrowRight size={18} />
            </button>
            
            <a
              href="#resume"
              className="px-6 py-3.5 rounded-2xl font-semibold text-slate-700 dark:text-slate-200 border border-slate-250 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/40 active:scale-98 transition-all flex items-center space-x-2 cursor-pointer"
            >
              <span>Download Resume</span>
              <Download size={18} />
            </a>
          </motion.div>

          {/* Social Icons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.55 }}
            className="flex items-center space-x-4 pt-6"
          >
            {[
              { icon: <GithubIcon className="w-5 h-5" />, href: 'https://github.com', label: 'GitHub' },
              { icon: <LinkedinIcon className="w-5 h-5" />, href: 'https://linkedin.com', label: 'LinkedIn' },
              { icon: <TwitterIcon className="w-5 h-5" />, href: 'https://twitter.com', label: 'Twitter' },
              { icon: <Mail size={20} />, href: 'mailto:hello@arjundev.com', label: 'Email' },
            ].map((social, index) => (
              <a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="w-11 h-11 rounded-xl flex items-center justify-center border border-slate-200/80 dark:border-slate-800 text-slate-500 hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-400 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors shadow-sm cursor-pointer"
              >
                {social.icon}
              </a>
            ))}
          </motion.div>
        </div>

        {/* Right Graphic Column */}
        <div className="lg:col-span-5 relative flex justify-center items-center py-10 lg:py-0">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="relative w-72 h-72 sm:w-85 sm:h-85 lg:w-96 lg:h-96"
          >
            {/* Glowing background ring */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-brand-600 to-sky-400 opacity-20 dark:opacity-15 blur-2xl animate-pulse-glow -z-10"></div>
            
            {/* Central image mask/container */}
            <div className="relative w-full h-full rounded-full border-2 border-slate-200/50 dark:border-slate-800/50 p-3 overflow-visible">
              <div className="relative w-full h-full rounded-full overflow-hidden bg-gradient-to-tr from-brand-50 to-brand-100/30 dark:from-slate-900 dark:to-slate-800">
                <img
                  src="/assets/hero_avatar.png"
                  alt="Anurag Goyal"
                  className="w-full h-full object-cover object-center translate-y-2 scale-105"
                  onError={(e) => {
                    // Fallback visual in case image fails to load
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
            </div>

            {/* Floating Card 1: Available for Freelance */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -top-6 left-6 sm:-top-8 sm:left-10 px-4 py-2.5 rounded-2xl glass-card flex items-center space-x-2.5 border border-white/40 shadow-md pointer-events-none select-none z-10"
            >
              <div className="w-3 h-3 rounded-full bg-emerald-500 relative flex items-center justify-center">
                <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-75"></span>
              </div>
              <div className="text-left">
                <p className="text-[10px] text-slate-400 dark:text-slate-500 font-bold tracking-wider uppercase leading-none">Status</p>
                <p className="text-[12px] text-slate-800 dark:text-slate-200 font-semibold mt-0.5 leading-none">Available for Freelance</p>
              </div>
            </motion.div>

            {/* Floating Card 2: Projects Completed */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 0.5 }}
              className="absolute top-16 -right-6 sm:top-20 sm:-right-8 px-5 py-3 rounded-2xl glass-card flex items-center space-x-3.5 border border-white/40 shadow-md pointer-events-none select-none z-10"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-500 to-sky-400 text-white flex items-center justify-center">
                <Award size={20} />
              </div>
              <div className="text-left">
                <p className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase leading-none">Projects</p>
                <p className="text-lg font-extrabold text-slate-800 dark:text-white leading-none mt-1">25+</p>
              </div>
            </motion.div>

            {/* Floating Card 3: Building Modern Solutions */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-16 -left-8 px-4 py-3 rounded-2xl glass-card flex items-center space-x-3 border border-white/40 shadow-md pointer-events-none select-none z-10"
            >
              <div className="w-9 h-9 rounded-xl bg-sky-100 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 flex items-center justify-center">
                <Briefcase size={18} />
              </div>
              <div className="text-left">
                <p className="text-[11px] font-bold text-slate-800 dark:text-slate-200">Building Modern</p>
                <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">Digital Solutions</p>
              </div>
            </motion.div>

            {/* Floating Card 4: Years of Learning */}
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 4.8, ease: "easeInOut", delay: 0.8 }}
              className="absolute -bottom-4 right-4 sm:-bottom-6 sm:right-6 px-4 py-3 rounded-2xl glass-card flex items-center space-x-3 border border-white/40 shadow-md pointer-events-none select-none z-10"
            >
              <div className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-500 dark:text-indigo-400 flex items-center justify-center">
                <CheckCircle size={18} />
              </div>
              <div className="text-left">
                <p className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase leading-none">Experience</p>
                <p className="text-sm font-extrabold text-slate-800 dark:text-white leading-none mt-1">4+ Years</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-1.5 cursor-pointer opacity-70 hover:opacity-100 transition-opacity">
        <span className="text-[10px] font-bold tracking-widest text-slate-400 uppercase">Scroll Down</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-5 h-9 rounded-full border-2 border-slate-350 dark:border-slate-700 flex justify-center p-1.5"
        >
          <div className="w-1.5 h-2 rounded-full bg-brand-500"></div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
