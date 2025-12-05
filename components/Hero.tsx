import React from 'react';
import { RESUME_DATA } from '../constants';
import { Download, ChevronDown, Github, Linkedin, Mail } from 'lucide-react';

const Hero: React.FC = () => {
  const scrollToProjects = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById('projects');
    if (element) {
      const offsetPosition = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="about" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-transparent">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid-white bg-[length:50px_50px] pointer-events-none opacity-20"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-950/50 to-slate-950 pointer-events-none"></div>
      
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-[120px] mix-blend-screen animate-pulse duration-[10000ms]"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-[120px] mix-blend-screen"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/50 border border-slate-700/50 backdrop-blur-md mb-8">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          <span className="text-xs font-medium text-slate-300 tracking-wide">Available for new projects</span>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 tracking-tight">
          {RESUME_DATA.name}
        </h1>
        
        <div className="h-1 w-24 bg-gradient-to-r from-cyan-500 to-blue-600 mx-auto rounded-full mb-8"></div>

        <h2 className="text-2xl md:text-4xl font-light text-slate-300 mb-8 max-w-3xl mx-auto">
          Crafting immersive <span className="text-cyan-400 font-normal">XR Experiences</span> & <span className="text-indigo-400 font-normal">Interactive Simulations</span>
        </h2>
        
        <p className="max-w-2xl mx-auto text-slate-400 text-lg leading-relaxed mb-10">
          {RESUME_DATA.summary}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <a 
            href="#projects"
            onClick={scrollToProjects}
            className="min-w-[160px] px-8 py-3.5 bg-cyan-600 hover:bg-cyan-500 text-white font-medium rounded-full transition-all shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:-translate-y-0.5 cursor-pointer"
          >
            View Projects
          </a>
          
          {/* UPDATED: Resume Download Button */}
          <a 
            href="/resume.pdf"
            download="Roshan_Kumar_Resume.pdf"
            className="min-w-[160px] px-8 py-3.5 bg-slate-900/50 hover:bg-slate-800 text-white font-medium rounded-full transition-all flex items-center justify-center gap-2 border border-slate-700 hover:border-slate-600 backdrop-blur-sm cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Resume
          </a>
        </div>

        {/* Social Links */}
        <div className="flex items-center justify-center gap-6 text-slate-500">
          {/* <a href="#" className="hover:text-white hover:scale-110 transition-all p-2">
            <Github className="w-6 h-6" />
          </a> */}
          <a href="https://www.linkedin.com/in/roshankumar2002/" className="hover:text-blue-400 hover:scale-110 transition-all p-2">
           <Linkedin className="w-6 h-6" />
          </a>
          <a href={`mailto:${RESUME_DATA.contact.email}`} className="hover:text-cyan-400 hover:scale-110 transition-all p-2">
            <Mail className="w-6 h-6" />
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-slate-600">
        <ChevronDown className="w-6 h-6" />
      </div>
    </section>
  );
};

export default Hero;