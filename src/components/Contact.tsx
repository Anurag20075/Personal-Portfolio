import React, { useState } from 'react';
import { Mail, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { GithubIcon, LinkedinIcon, TwitterIcon } from './SocialIcons';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const contactInfo = [
    { icon: <Mail className="w-5 h-5" />, label: 'Email', value: 'hello@arjundev.com', href: 'mailto:hello@arjundev.com' },
    { icon: <LinkedinIcon className="w-5 h-5" />, label: 'LinkedIn', value: 'linkedin.com/in/arjundev', href: 'https://linkedin.com' },
    { icon: <GithubIcon className="w-5 h-5" />, label: 'GitHub', value: 'github.com/arjundev', href: 'https://github.com' },
    { icon: <TwitterIcon className="w-5 h-5" />, label: 'Twitter', value: '@arjundev', href: 'https://twitter.com' },
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      setErrorMessage('Please fill in all required fields.');
      return;
    }

    setStatus('loading');
    
    // Simulate submission
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 relative overflow-hidden grid-bg">
      <div className="absolute top-1/2 right-1/4 w-96 h-96 radial-glow rounded-full -z-10 blur-3xl opacity-30"></div>
      
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-50 dark:bg-brand-950/20 border border-brand-100/50 dark:border-brand-900/30 mb-4">
            <Mail size={14} className="text-brand-650 dark:text-brand-400" />
            <span className="text-xs font-bold text-brand-700 dark:text-brand-400 tracking-wide uppercase">
              Contact
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-slate-900 dark:text-white leading-tight">
            Let's Build Something Amazing
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-3 text-sm sm:text-base">
            Have a project in mind, looking for a developer, or simply want to connect? Hit the form below!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          
          {/* Left Column: Contact info details */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="text-left space-y-4">
              <h3 className="font-heading font-extrabold text-xl text-slate-900 dark:text-white">
                Get In Touch
              </h3>
              <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                I'm always open to discussing new web design concepts, projects, freelance opportunities, or full-time roles.
              </p>
            </div>

            {/* Info Grid */}
            <div className="space-y-4 text-left">
              {contactInfo.map((info, index) => (
                <a
                  key={index}
                  href={info.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-2xl glass-card border border-white/50 hover:border-brand-500/30 flex items-center space-x-4 shadow-sm hover:shadow-md transition-all group cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-xl bg-brand-50 dark:bg-brand-950/30 text-brand-600 dark:text-brand-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    {info.icon}
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase leading-none">{info.label}</p>
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-205 dark:text-slate-200 mt-1 leading-tight">{info.value}</p>
                  </div>
                </a>
              ))}
            </div>

            {/* Envelope graphic card */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
              className="p-6 rounded-3xl glass-card border border-white/60 shadow-lg relative overflow-hidden select-none pointer-events-none hidden lg:flex flex-col items-center justify-center h-44 text-center"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-tr from-brand-600/10 to-sky-400/20 rounded-full blur-xl"></div>
              <div className="w-12 h-12 rounded-full bg-brand-50 dark:bg-slate-900 flex items-center justify-center mb-3">
                <Mail className="w-6 h-6 text-brand-600 dark:text-brand-400 animate-pulse" />
              </div>
              <h4 className="font-heading font-extrabold text-sm text-slate-850 dark:text-slate-200">Anurag Goyal</h4>
              <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">Responsive Developer</p>
            </motion.div>
          </div>

          {/* Right Column: Contact form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-3xl glass-card border border-slate-200/50 dark:border-slate-800/40 shadow-lg bg-white/40 dark:bg-slate-900/20">
              
              <form onSubmit={handleSubmit} className="space-y-5 text-left">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                      Your Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-950/60 focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none text-slate-800 dark:text-white text-sm font-medium transition-all"
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                      Your Email <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-950/60 focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none text-slate-800 dark:text-white text-sm font-medium transition-all"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="subject" className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Project Inquiry"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-950/60 focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none text-slate-800 dark:text-white text-sm font-medium transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                    Your Message <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Let's build a customizable dashboard..."
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-950/60 focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none text-slate-800 dark:text-white text-sm font-medium transition-all resize-none"
                    required
                  />
                </div>

                {/* Form Message States */}
                <AnimatePresence mode="wait">
                  {status === 'success' && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-250 dark:border-emerald-900/30 flex items-center space-x-2 text-emerald-700 dark:text-emerald-450"
                    >
                      <CheckCircle2 size={18} className="shrink-0" />
                      <span className="text-xs sm:text-sm font-semibold">Message sent successfully! I will reply shortly.</span>
                    </motion.div>
                  )}

                  {status === 'error' && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="p-4 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-250 dark:border-rose-900/30 flex items-center space-x-2 text-rose-700 dark:text-rose-450"
                    >
                      <AlertCircle size={18} className="shrink-0" />
                      <span className="text-xs sm:text-sm font-semibold">{errorMessage}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-brand-600 to-sky-500 hover:shadow-lg hover:shadow-brand-500/25 active:scale-98 transition-all duration-200 text-white font-semibold text-sm sm:text-base flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
                >
                  {status === 'loading' ? (
                    <div className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white animate-spin"></div>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send size={15} />
                    </>
                  )}
                </button>

              </form>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
