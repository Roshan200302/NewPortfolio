import React from 'react';
import { RESUME_DATA } from '../constants';
import { Trophy, Award, Star } from 'lucide-react';

const Achievements: React.FC = () => {
  return (
    <section id="achievements" className="py-24 bg-transparent relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute left-0 bottom-0 w-full h-1/2 bg-gradient-to-t from-slate-900/20 to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <span className="text-yellow-500 font-semibold tracking-wider text-sm uppercase">Recognition</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">Honors & Awards</h2>
          <div className="h-1 w-20 bg-yellow-500 mx-auto rounded-full mt-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {RESUME_DATA.achievements.map((item, idx) => (
            <div key={idx} className="glass-panel p-6 rounded-2xl border-t-2 border-t-yellow-500/50 hover:border-t-yellow-400 transition-all duration-300 hover:shadow-lg hover:bg-slate-900/60">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-yellow-500/10 flex items-center justify-center border border-yellow-500/20">
                  {idx % 2 === 0 ? <Trophy className="w-5 h-5 text-yellow-400" /> : <Award className="w-5 h-5 text-yellow-400" />}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-2 leading-tight">{item.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;