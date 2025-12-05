import React, { useState } from 'react';
import { RESUME_DATA } from '../constants';
import { ExternalLink, Layers, Box, Cpu, Smartphone, Glasses, ArrowUpRight } from 'lucide-react';

const Projects: React.FC = () => {
  const [filter, setFilter] = useState<'ALL' | 'VR' | 'AR' | 'MR' | 'AI'>('ALL');

  const filteredProjects = filter === 'ALL' 
    ? RESUME_DATA.projects 
    : RESUME_DATA.projects.filter(p => p.category === filter);

  // Helper to get icon and color based on category
  const getCategoryStyle = (category: string) => {
    switch (category) {
      case 'VR': return { icon: <Glasses className="w-6 h-6" />, color: 'cyan', bg: 'from-cyan-500/20 to-blue-600/5' };
      case 'AR': return { icon: <Smartphone className="w-6 h-6" />, color: 'purple', bg: 'from-purple-500/20 to-pink-600/5' };
      case 'MR': return { icon: <Box className="w-6 h-6" />, color: 'orange', bg: 'from-orange-500/20 to-red-600/5' };
      case 'AI': return { icon: <Cpu className="w-6 h-6" />, color: 'emerald', bg: 'from-emerald-500/20 to-teal-600/5' };
      default: return { icon: <Layers className="w-6 h-6" />, color: 'slate', bg: 'from-slate-500/20 to-slate-600/5' };
    }
  };

  return (
    <section id="projects" className="py-24 bg-transparent relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-slate-950 opacity-40 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <span className="text-cyan-500 font-semibold tracking-wider text-sm uppercase">Portfolio</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">Selected Works</h2>
            <div className="h-1 w-20 bg-gradient-to-r from-cyan-500 to-indigo-600 rounded-full mt-4"></div>
          </div>
          
          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-2">
            {['ALL', 'VR', 'AR', 'MR', 'AI'].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat as any)}
                className={`px-5 py-2 rounded-full text-xs font-bold tracking-wide transition-all border ${
                  filter === cat 
                    ? 'bg-cyan-600 border-cyan-500 text-white shadow-lg shadow-cyan-500/25' 
                    : 'bg-slate-900/50 border-slate-800 text-slate-400 hover:border-slate-600 hover:text-white backdrop-blur-sm'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, idx) => {
            const style = getCategoryStyle(project.category);
            const colorClass = `text-${style.color}-400`;
            const borderHover = `group-hover:border-${style.color}-500/50`;
            const bgHover = `group-hover:shadow-[0_0_30px_rgba(0,0,0,0.3)]`;

            return (
              <div 
                key={idx} 
                className={`group relative glass-panel rounded-2xl p-1 border border-slate-800 transition-all duration-300 hover:-translate-y-2 ${borderHover} ${bgHover} flex flex-col h-full`}
              >
                {/* Decorative Header Area */}
                <div className={`relative h-32 rounded-xl bg-gradient-to-br ${style.bg} overflow-hidden`}>
                  {/* Abstract Grid/Dots */}
                  <div className="absolute inset-0 bg-grid-white bg-[length:20px_20px] opacity-[0.1]"></div>
                  
                  {/* Large Background Icon Faded */}
                  <div className={`absolute -right-4 -bottom-4 opacity-10 transform rotate-12 scale-150 transition-transform duration-700 group-hover:scale-125 ${colorClass}`}>
                    {style.icon}
                  </div>

                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-slate-950/40 backdrop-blur-md border border-white/10 text-xs font-bold text-white shadow-sm`}>
                      <span className={colorClass}>{style.icon}</span>
                      {project.category}
                    </div>
                  </div>
                </div>
                
                {/* Content */}
                <div className="p-6 flex-1 flex flex-col">
                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed line-clamp-3">
                      {project.description}
                    </p>
                  </div>
                  
                  <div className="mt-auto pt-4 border-t border-slate-800/50 flex items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-2">
                       {/* Tools as badges */}
                       {project.tools.split(',').slice(0, 2).map((tool, tIdx) => (
                         <span key={tIdx} className="text-[10px] font-medium px-2 py-1 rounded bg-slate-800 text-slate-300 border border-slate-700">
                           {tool.trim()}
                         </span>
                       ))}
                       {project.tools.split(',').length > 2 && (
                         <span className="text-[10px] font-medium px-2 py-1 rounded bg-slate-800 text-slate-500 border border-slate-700">
                           +{project.tools.split(',').length - 2}
                         </span>
                       )}
                    </div>

                    <button className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-800 hover:bg-cyan-500 hover:text-white text-slate-400 transition-all">
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;