import React from 'react';

const Marquee: React.FC = () => {
  const techStack = [
    { name: 'React', icon: '⚛️' },
    { name: 'Next.js', icon: '🚀' },
    { name: 'Tailwind CSS', icon: '🎨' },
    { name: 'TypeScript', icon: '🔷' },
    { name: 'Node.js', icon: '🟢' },
    { name: 'MongoDB', icon: '🍃' },
    { name: 'PostgreSQL', icon: '🐘' },
    { name: 'Docker', icon: '🐳' },
    { name: 'Git', icon: '🐙' },
    { name: 'Figma', icon: '✨' },
    { name: 'Framer Motion', icon: '🌪️' },
  ];

  // Duplicate the array to create a seamless infinite loop
  const scrollItems = [...techStack, ...techStack, ...techStack];

  return (
    <div className="w-full py-10 bg-slate-50/5 dark:bg-slate-900/5 border-y border-slate-100 dark:border-slate-800/80 overflow-hidden relative select-none pointer-events-none">
      {/* Gradient overlays to fade out edges */}
      <div className="absolute top-0 bottom-0 left-0 w-16 md:w-36 bg-gradient-to-r from-white dark:from-slate-950 to-transparent z-10"></div>
      <div className="absolute top-0 bottom-0 right-0 w-16 md:w-36 bg-gradient-to-l from-white dark:from-slate-950 to-transparent z-10"></div>

      <div className="flex w-max items-center animate-infinite-scroll">
        {scrollItems.map((tech, idx) => (
          <div
            key={idx}
            className="flex items-center space-x-2.5 mx-8 md:mx-12 hover:scale-105 transition-transform"
          >
            <span className="text-xl md:text-2xl">{tech.icon}</span>
            <span className="font-heading font-extrabold text-sm md:text-base tracking-wide text-slate-400 dark:text-slate-500 hover:text-slate-850 dark:hover:text-slate-200 transition-colors uppercase">
              {tech.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Marquee;
