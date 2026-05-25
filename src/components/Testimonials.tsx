import React, { useState } from 'react';
import { MessageSquare, ArrowLeft, ArrowRight, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Testimonial {
  name: string;
  role: string;
  company: string;
  image: string;
  rating: number;
  content: string;
  isSvgAvatar?: boolean;
  avatarColor?: string;
  initials?: string;
}

const Testimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials: Testimonial[] = [
    {
      name: 'Rohit Sharma',
      role: 'Product Manager',
      company: 'GrowSaaS',
      image: '/assets/rohit.png',
      rating: 5,
      content: 'Arjun is an exceptional frontend developer. He turned our designs into high-performance React components with meticulous attention to styling, grid alignment, and micro-animations. Highly professional!',
    },
    {
      name: 'Priya Patel',
      role: 'CEO & Co-Founder',
      company: 'DesignCraft',
      image: '',
      isSvgAvatar: true,
      avatarColor: 'from-pink-500 to-rose-450 bg-gradient-to-tr text-pink-100',
      initials: 'PP',
      rating: 5,
      content: 'Working with Arjun was a smooth experience from start to finish. He has a great sense of visual aesthetics and UI details, which is rare for standard full stack programmers. Our page loads incredibly fast now!',
    },
    {
      name: 'Ankit Verma',
      role: 'CTO',
      company: 'TechWave Inc',
      image: '',
      isSvgAvatar: true,
      avatarColor: 'from-blue-500 to-indigo-550 bg-gradient-to-tr text-blue-100',
      initials: 'AV',
      rating: 5,
      content: 'Arjun helped us rebuild our legacy API handlers and migrate our frontend into modern Next.js. His clean coding patterns and extensive documentation made it extremely simple for our in-house engineering team to hand over.',
    },
  ];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-20 relative overflow-hidden bg-slate-50/10 dark:bg-slate-900/5">
      <div className="absolute top-1/2 left-1/4 w-96 h-96 radial-glow rounded-full -z-10 blur-3xl opacity-30"></div>

      <div className="max-w-5xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-50 dark:bg-brand-950/20 border border-brand-100/50 dark:border-brand-900/30 mb-4">
            <MessageSquare size={14} className="text-brand-650 dark:text-brand-400" />
            <span className="text-xs font-bold text-brand-700 dark:text-brand-400 tracking-wide uppercase">
              Testimonials
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-slate-900 dark:text-white leading-tight">
            What People Say
          </h2>
        </div>

        {/* Carousel Wrapper */}
        <div className="relative">
          <div className="overflow-hidden min-h-[300px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.35, ease: 'easeInOut' }}
                className="w-full max-w-3xl p-8 md:p-10 rounded-3xl glass-card border border-white/50 relative flex flex-col items-center text-center space-y-6 shadow-md"
              >
                {/* Large decorative quotation mark */}
                <span className="absolute top-4 left-6 text-7xl font-serif text-slate-200/50 dark:text-slate-800/40 select-none pointer-events-none">“</span>

                {/* Rating stars */}
                <div className="flex items-center space-x-1">
                  {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                    <Star key={i} size={16} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-base sm:text-lg text-slate-650 dark:text-slate-300 italic font-medium leading-relaxed max-w-2xl">
                  "{testimonials[activeIndex].content}"
                </p>

                {/* Profile Details */}
                <div className="flex flex-col items-center space-y-3">
                  {/* Profile Avatar */}
                  <div className="w-14 h-14 rounded-full overflow-hidden border border-slate-200 dark:border-slate-850 shadow-sm flex items-center justify-center">
                    {testimonials[activeIndex].isSvgAvatar ? (
                      <div className={`w-full h-full rounded-full flex items-center justify-center font-heading font-bold text-sm bg-gradient-to-tr ${testimonials[activeIndex].avatarColor}`}>
                        {testimonials[activeIndex].initials}
                      </div>
                    ) : (
                      <img
                        src={testimonials[activeIndex].image}
                        alt={testimonials[activeIndex].name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    )}
                  </div>

                  <div className="text-center">
                    <h4 className="font-heading font-extrabold text-slate-900 dark:text-white text-base">
                      {testimonials[activeIndex].name}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-450 font-semibold mt-0.5">
                      {testimonials[activeIndex].role} &bull; <span className="text-brand-600 dark:text-brand-400">{testimonials[activeIndex].company}</span>
                    </p>
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

          {/* Left/Right Buttons */}
          <div className="flex items-center justify-center space-x-4 mt-8">
            <button
              onClick={handlePrev}
              className="p-3 rounded-xl border border-slate-200/80 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-brand-600 dark:hover:text-brand-400 transition-colors shadow-sm cursor-pointer"
              aria-label="Previous testimonial"
            >
              <ArrowLeft size={16} />
            </button>

            {/* Slider Dots */}
            <div className="flex items-center space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-200 cursor-pointer ${
                    activeIndex === index
                      ? 'bg-brand-600 dark:bg-brand-400 w-6'
                      : 'bg-slate-300 dark:bg-slate-700'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="p-3 rounded-xl border border-slate-200/80 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-brand-600 dark:hover:text-brand-400 transition-colors shadow-sm cursor-pointer"
              aria-label="Next testimonial"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
