import React from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterIcon } from './SocialIcons';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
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
    <footer className="bg-slate-50/50 dark:bg-slate-950/80 border-t border-slate-150 dark:border-slate-900/80 pt-16 pb-8 relative z-20">
      
      {/* Footer Top directory */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-10 md:gap-8 pb-12 border-b border-slate-200/50 dark:border-slate-900/50">
        
        {/* Brand Column (Col Span 4) */}
        <div className="md:col-span-4 flex flex-col items-start space-y-4 text-left">
          <div className="flex items-center space-x-2.5 cursor-pointer" onClick={scrollToTop}>
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-brand-600 to-sky-400 flex items-center justify-center text-white font-heading font-bold shadow-md shadow-brand-500/10">
              A
            </div>
            <span className="font-heading font-bold text-lg bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
              Anurag Goyal
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-505 text-slate-500 dark:text-slate-400 leading-relaxed font-medium max-w-sm">
            Building digital products that make a difference. Specializing in high-performance frontends and optimized backend handlers.
          </p>
        </div>

        {/* Column 2: Quick Links (Col Span 2) */}
        <div className="md:col-span-2 flex flex-col items-start space-y-3.5 text-left">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-white">Quick Links</h4>
          <div className="flex flex-col space-y-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium">
            {['home', 'about', 'skills', 'projects'].map((link) => (
              <button
                key={link}
                onClick={() => scrollToSection(link)}
                className="hover:text-brand-600 dark:hover:text-brand-400 capitalize transition-colors cursor-pointer text-left"
              >
                {link}
              </button>
            ))}
          </div>
        </div>

        {/* Column 3: Services (Col Span 3) */}
        <div className="md:col-span-3 flex flex-col items-start space-y-3.5 text-left">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-white">Services</h4>
          <div className="flex flex-col space-y-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium">
            {['Web Development', 'Full Stack Apps', 'API Development', 'UI/UX Design'].map((serv) => (
              <button
                key={serv}
                onClick={() => scrollToSection('services')}
                className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors cursor-pointer text-left"
              >
                {serv}
              </button>
            ))}
          </div>
        </div>

        {/* Column 4: Connect (Col Span 3) */}
        <div className="md:col-span-3 flex flex-col items-start space-y-4 text-left">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-white">Let's Connect</h4>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
            I'm always open to discussing new projects and opportunities.
          </p>
          <div className="flex items-center space-x-3">
            {[
              { icon: <GithubIcon className="w-4 h-4" />, href: 'https://github.com' },
              { icon: <LinkedinIcon className="w-4 h-4" />, href: 'https://linkedin.com' },
              { icon: <TwitterIcon className="w-4 h-4" />, href: 'https://twitter.com' },
              { icon: <Mail size={16} />, href: 'mailto:hello@arjundev.com' },
            ].map((soc, idx) => (
              <a
                key={idx}
                href={soc.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-505 dark:text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-slate-50 dark:hover:bg-slate-800/40 flex items-center justify-center transition-colors cursor-pointer"
              >
                {soc.icon}
              </a>
            ))}
          </div>
        </div>

      </div>

      {/* Footer Bottom copyright */}
      <div className="max-w-7xl mx-auto px-6 pt-8 flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
        <span className="text-xs text-slate-450 dark:text-slate-500 font-semibold select-none">
          &copy; {new Date().getFullYear()} Anurag Goyal. All rights reserved.
        </span>

        {/* Back to top button */}
        <button
          onClick={scrollToTop}
          className="w-9 h-9 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 flex items-center justify-center shadow-sm cursor-pointer hover:-translate-y-0.5 transition-all"
          aria-label="Scroll back to top"
        >
          <ArrowUp size={16} />
        </button>
      </div>

    </footer>
  );
};

export default Footer;
