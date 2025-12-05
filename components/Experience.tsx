import React from 'react';
import { RESUME_DATA } from '../constants';
import { Briefcase, GraduationCap, Calendar, ArrowRight } from 'lucide-react';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 bg-transparent relative overflow-hidden">
      {/* Subtle Background Accent */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid lg:grid-cols-12 gap-12">
          {/* Experience Column */}
          <div className="lg:col-span-7">
             <div className="mb-12">
              <span className="text-cyan-500 font-semibold tracking-wider text-sm uppercase">Career Path</span>
              <h2 className="text-3xl font-bold text-white mt-2">Professional Experience</h2>
            </div>

            <div className="relative border-l border-slate-800 ml-3 md:ml-6 space-y-12">
              {RESUME_DATA.experience.map((exp, idx) => (
                <div key={idx} className="relative pl-8 md:pl-12 group">
                  {/* Dot */}
                  <div className="absolute -left-[5px] md:-left-[7px] top-2 w-3 h-3 md:w-4 md:h-4 rounded-full bg-slate-900 border-2 border-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.5)] group-hover:scale-125 transition-transform"></div>
                  
                  <div className="glass-panel p-6 rounded-xl transition-all hover:bg-slate-900/80 hover:border-slate-700">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">{exp.role}</h3>
                        <div className="text-lg text-slate-400 font-medium mt-1">{exp.company}</div>
                      </div>
                      <div className="mt-2 sm:mt-0 flex items-center text-xs font-semibold text-slate-500 bg-slate-900 px-3 py-1 rounded-full border border-slate-800">
                        <Calendar className="w-3.5 h-3.5 mr-2 text-cyan-500" />
                        {exp.period}
                      </div>
                    </div>
                    
                    <ul className="space-y-3">
                      {exp.details.map((detail, i) => (
                        <li key={i} className="text-slate-300 text-sm leading-relaxed flex items-start">
                          <ArrowRight className="w-4 h-4 text-cyan-500/50 mr-3 mt-1 shrink-0" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education Column */}
          <div className="lg:col-span-5">
             <div className="mb-12">
              <span className="text-indigo-500 font-semibold tracking-wider text-sm uppercase">Academic Background</span>
              <h2 className="text-3xl font-bold text-white mt-2">Education</h2>
            </div>

            <div className="space-y-6">
              {RESUME_DATA.education.map((edu, idx) => (
                <div key={idx} className="group relative glass-panel p-6 rounded-xl hover:border-indigo-500/30 transition-all">
                  <div className="absolute top-6 right-6 p-2 bg-slate-800/50 rounded-lg text-indigo-400 group-hover:bg-indigo-500/20 group-hover:text-indigo-300 transition-colors">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  
                  <div className="text-xs font-semibold text-indigo-400 mb-2 uppercase tracking-wide">{edu.period}</div>
                  <h3 className="text-lg font-bold text-white mb-1 group-hover:text-indigo-300 transition-colors">{edu.degree}</h3>
                  <p className="text-slate-400">{edu.institution}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Experience;