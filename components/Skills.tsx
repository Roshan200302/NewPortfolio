import React from 'react';
import { RESUME_DATA } from '../constants';
import { Code2, Monitor, Cpu, Layers, Box, Terminal } from 'lucide-react';

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 bg-transparent relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-cyan-500 font-semibold tracking-wider text-sm uppercase">Expertise</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-4">Technical Proficiency</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Main Resume Categories */}
          {RESUME_DATA.skills.map((category, idx) => (
            <div 
              key={idx} 
              className="glass-panel p-8 rounded-2xl hover:border-cyan-500/30 transition-all duration-300 hover:shadow-[0_0_30px_rgba(34,211,238,0.1)] group"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center group-hover:border-cyan-500/50 transition-colors">
                   {category.category === "Tools" ? (
                    <Box className="w-6 h-6 text-cyan-400" />
                  ) : (
                    <Terminal className="w-6 h-6 text-indigo-400" />
                  )}
                </div>
                <h3 className="text-xl font-bold text-white">{category.category}</h3>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {category.items.map((item, i) => (
                  <span 
                    key={i}
                    className="px-3 py-1.5 bg-slate-800/50 text-slate-300 rounded-md text-sm font-medium border border-slate-700/50 hover:text-white hover:border-slate-600 hover:bg-slate-800 transition-all cursor-default"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
          
          {/* Enhanced visual blocks for inferred skills */}
          <div className="glass-panel p-8 rounded-2xl hover:border-green-500/30 transition-all duration-300 hover:shadow-[0_0_30px_rgba(34,197,94,0.1)] group">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center group-hover:border-green-500/50 transition-colors">
                <Cpu className="w-6 h-6 text-green-400" />
              </div>
              <h3 className="text-xl font-bold text-white">XR Hardware</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1.5 bg-slate-800/50 text-slate-300 rounded-md text-sm font-medium border border-slate-700/50 hover:text-white hover:border-slate-600 transition-all">Meta Quest</span>
              <span className="px-3 py-1.5 bg-slate-800/50 text-slate-300 rounded-md text-sm font-medium border border-slate-700/50 hover:text-white hover:border-slate-600 transition-all">HoloLens</span>
              <span className="px-3 py-1.5 bg-slate-800/50 text-slate-300 rounded-md text-sm font-medium border border-slate-700/50 hover:text-white hover:border-slate-600 transition-all">HTC Vive</span>
              <span className="px-3 py-1.5 bg-slate-800/50 text-slate-300 rounded-md text-sm font-medium border border-slate-700/50 hover:text-white hover:border-slate-600 transition-all">AR Core</span>
            </div>
          </div>

          <div className="glass-panel p-8 rounded-2xl hover:border-pink-500/30 transition-all duration-300 hover:shadow-[0_0_30px_rgba(236,72,153,0.1)] group">
             <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center group-hover:border-pink-500/50 transition-colors">
                <Layers className="w-6 h-6 text-pink-400" />
              </div>
              <h3 className="text-xl font-bold text-white">Development Areas</h3>
            </div>
             <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1.5 bg-slate-800/50 text-slate-300 rounded-md text-sm font-medium border border-slate-700/50 hover:text-white hover:border-slate-600 transition-all">Digital Twins</span>
              <span className="px-3 py-1.5 bg-slate-800/50 text-slate-300 rounded-md text-sm font-medium border border-slate-700/50 hover:text-white hover:border-slate-600 transition-all">Simulation</span>
              <span className="px-3 py-1.5 bg-slate-800/50 text-slate-300 rounded-md text-sm font-medium border border-slate-700/50 hover:text-white hover:border-slate-600 transition-all">Serious Games</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;