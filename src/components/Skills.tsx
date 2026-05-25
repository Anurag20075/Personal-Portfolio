import React, { useState } from 'react';
import { Cpu, Layout, Server, Database, Settings2, Brain } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { FigmaIcon } from './SocialIcons';

type Category = 'All' | 'Frontend' | 'Backend' | 'Database' | 'DevOps' | 'Design' | 'AI/Tools';

interface SkillItem {
  name: string;
  category: Category;
  icon: React.ReactNode;
  skillsList: string[];
  description: string;
}

const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');

  const categories: Category[] = ['All', 'Frontend', 'Backend', 'Database', 'DevOps', 'Design', 'AI/Tools'];

  const skillItems: SkillItem[] = [
    {
      name: 'Frontend Engineering',
      category: 'Frontend',
      icon: <Layout className="w-6 h-6 text-sky-500" />,
      skillsList: ['React.js', 'Next.js', 'Tailwind CSS', 'TypeScript', 'Framer Motion'],
      description: 'Building interactive interfaces, web performance optimization, and responsive design layouts.',
    },
    {
      name: 'Backend Systems',
      category: 'Backend',
      icon: <Server className="w-6 h-6 text-emerald-500" />,
      skillsList: ['Node.js', 'Express.js', 'REST APIs', 'GraphQL', 'WebSockets'],
      description: 'Developing modular servers, microservices, token authorization, and server-side logic.',
    },
    {
      name: 'Database & APIs',
      category: 'Database',
      icon: <Database className="w-6 h-6 text-indigo-500" />,
      skillsList: ['MongoDB', 'PostgreSQL', 'Firebase', 'Prisma', 'Supabase'],
      description: 'Relational & non-relational database design, query optimization, caching, and ORMs.',
    },
    {
      name: 'DevOps & Deployment',
      category: 'DevOps',
      icon: <Settings2 className="w-6 h-6 text-amber-500" />,
      skillsList: ['Docker', 'Vercel', 'AWS', 'GitHub Actions', 'CI/CD Pipelines'],
      description: 'Containerization, automated workflow deployment, serverless hosting, and script integrations.',
    },
    {
      name: 'UI/UX & Animation',
      category: 'Design',
      icon: <FigmaIcon className="w-6 h-6 text-pink-500" />,
      skillsList: ['Figma', 'UI Layout Design', 'Interactive Prototypes', 'Micro-interactions'],
      description: 'Wireframing, modern component styling, grid design systems, and web accessibility checks.',
    },
    {
      name: 'AI & Modern Tools',
      category: 'AI/Tools',
      icon: <Brain className="w-6 h-6 text-violet-505 text-violet-500" />,
      skillsList: ['OpenAI API', 'LangChain', 'Vector DBs (Pinecone)', 'AI Agent Workflows'],
      description: 'Integrating LLMs, prompt structuring, retrieval augmented generation, and task automations.',
    },
  ];

  const filteredSkills = selectedCategory === 'All'
    ? skillItems
    : skillItems.filter(item => item.category === selectedCategory);

  // Tech Orbit Config
  const orbit1Icons = ['⚛️', '🔷', '⚡', '🟢'];
  const orbit2Icons = ['🐳', '🔥', '🎨', '🐙'];

  return (
    <section id="skills" className="py-20 relative overflow-hidden">
      <div className="absolute top-10 right-0 w-80 h-80 radial-glow rounded-full -z-10 blur-3xl opacity-30"></div>
      
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-50 dark:bg-brand-950/20 border border-brand-100/50 dark:border-brand-900/30 mb-4">
            <Cpu size={14} className="text-brand-650 dark:text-brand-400" />
            <span className="text-xs font-bold text-brand-700 dark:text-brand-400 tracking-wide uppercase">
              Skills & Expertise
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-slate-900 dark:text-white leading-tight">
            My Tech Universe
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-3 text-sm sm:text-base">
            A selection of technologies and design tools I use to build robust, modern, and high-performance applications.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Interactive Solar System Orbit */}
          <div className="lg:col-span-5 flex justify-center items-center h-[320px] sm:h-[400px] relative">
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 flex items-center justify-center">
              
              {/* Central Sun (Logo) */}
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-brand-600 to-sky-400 flex items-center justify-center text-white text-xl font-bold font-heading shadow-xl shadow-brand-550/20 z-30">
                A
              </div>

              {/* Inner Orbit (Radius: 100px) */}
              <div className="orbit-path w-[180px] h-[180px] z-10">
                <div className="relative w-full h-full animate-orbit-medium">
                  {orbit1Icons.map((icon, idx) => {
                    const angle = (idx * 360) / orbit1Icons.length;
                    return (
                      <div
                        key={idx}
                        className="absolute w-8 h-8 rounded-full glass-card border border-white/60 dark:border-slate-800/60 shadow-md flex items-center justify-center text-sm"
                        style={{
                          top: '50%',
                          left: '50%',
                          transform: `translate(-50%, -50%) rotate(${angle}deg) translate(90px) rotate(-${angle}deg)`,
                        }}
                      >
                        {icon}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Outer Orbit (Radius: 150px) */}
              <div className="orbit-path w-[280px] h-[280px] z-10">
                <div className="relative w-full h-full animate-orbit-slow">
                  {orbit2Icons.map((icon, idx) => {
                    const angle = (idx * 360) / orbit2Icons.length + 45; // Offset by 45deg
                    return (
                      <div
                        key={idx}
                        className="absolute w-8 h-8 rounded-full glass-card border border-white/60 dark:border-slate-800/60 shadow-md flex items-center justify-center text-sm"
                        style={{
                          top: '50%',
                          left: '50%',
                          transform: `translate(-50%, -50%) rotate(${angle}deg) translate(140px) rotate(-${angle}deg)`,
                        }}
                      >
                        {icon}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Dotted lines radiating outward */}
              <div className="absolute inset-0 border border-slate-100 dark:border-slate-900 rounded-full scale-110 pointer-events-none -z-20"></div>
            </div>
          </div>

          {/* Right Column: Skills Filter & Display List */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Category Pills */}
            <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-brand-600 text-white shadow-md shadow-brand-500/20'
                      : 'bg-slate-100/80 dark:bg-slate-800/50 text-slate-650 dark:text-slate-350 hover:bg-slate-200 dark:hover:bg-slate-800 border border-transparent dark:border-slate-800/30'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Skills Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <AnimatePresence mode="popLayout">
                {filteredSkills.map((skill) => (
                  <motion.div
                    key={skill.name}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className="p-5 rounded-2xl glass-card border border-white/50 flex flex-col text-left hover:shadow-md transition-shadow cursor-default group"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="p-2 rounded-xl bg-brand-50 dark:bg-brand-950/20 group-hover:scale-105 transition-transform">
                        {skill.icon}
                      </div>
                      <h3 className="font-heading font-extrabold text-slate-850 dark:text-white text-base">
                        {skill.name}
                      </h3>
                    </div>
                    
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-2.5 leading-relaxed">
                      {skill.description}
                    </p>

                    <div className="mt-4 pt-3 border-t border-slate-100/50 dark:border-slate-850/50 flex flex-wrap gap-1.5">
                      {skill.skillsList.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200/40 dark:border-slate-800 text-[10px] font-semibold text-slate-600 dark:text-slate-350"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Skills;
