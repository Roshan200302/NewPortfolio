import React, { useState } from 'react';
import { RESUME_DATA } from '../constants';
import { Mail, MapPin, Phone, Linkedin, Github, Twitter, ArrowUpRight, Check, Copy } from 'lucide-react';

const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleEmailAction = () => {
    // 1. Copy to clipboard
    navigator.clipboard.writeText(RESUME_DATA.contact.email);
    
    // 2. Show visual feedback
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);

    // 3. Try to open default mail client as well
    window.location.href = `mailto:${RESUME_DATA.contact.email}?subject=Project%20Inquiry%20from%20Portfolio`;
  };

  return (
    <footer id="contact" className="bg-transparent pt-20 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
          
          {/* Contact Info Column */}
          <div>
            <h2 className="text-4xl font-bold text-white mb-6">Let's build the future.</h2>
            <p className="text-slate-400 mb-8 max-w-md text-lg leading-relaxed">
              I'm always interested in hearing about new projects and opportunities in the XR space.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center text-slate-300 group">
                <div className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center mr-4 group-hover:bg-cyan-500/20 transition-colors">
                  <MapPin className="w-5 h-5 text-cyan-500" />
                </div>
                {RESUME_DATA.contact.location}
              </div>
              <div className="flex items-center text-slate-300 group">
                <div className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center mr-4 group-hover:bg-cyan-500/20 transition-colors">
                  <Phone className="w-5 h-5 text-cyan-500" />
                </div>
                {RESUME_DATA.contact.phone}
              </div>
              
              {/* Email Text Link - Copies on click as well */}
              <button 
                onClick={handleEmailAction}
                className="flex items-center text-slate-300 hover:text-white transition-colors group w-full text-left"
              >
                <div className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center mr-4 group-hover:bg-cyan-500/20 transition-colors">
                  <Mail className="w-5 h-5 text-cyan-500" />
                </div>
                <span className="flex items-center gap-2">
                  {RESUME_DATA.contact.email}
                  <span className="text-xs text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity">
                    (Click to copy)
                  </span>
                </span>
              </button>
            </div>
          </div>

          {/* Call to Action Column */}
          <div className="glass-panel p-8 rounded-2xl md:ml-auto w-full max-w-lg">
             <h3 className="text-white font-bold text-2xl mb-2">Start a conversation</h3>
             <p className="text-slate-400 text-sm mb-8">
               Have a project in mind or just want to chat about VR/AR? 
             </p>
             
             {/* Smart Action Button */}
             <button 
               onClick={handleEmailAction}
               className={`group flex items-center justify-center w-full py-4 font-bold rounded-xl transition-all duration-300 ${
                 copied 
                  ? 'bg-green-500 text-white scale-[1.02]' 
                  : 'bg-white text-slate-950 hover:bg-cyan-400 hover:scale-[1.02]'
               }`}
             >
               {copied ? 'Email Copied!' : 'Send me an email'}
               {copied ? (
                 <Check className="w-5 h-5 ml-2" />
               ) : (
                 <ArrowUpRight className="w-5 h-5 ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
               )}
             </button>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-slate-900 py-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-slate-100">ROSHAN<span className="text-cyan-400"> KUMAR</span></span>
            <span className="text-slate-600">|</span>
            <span className="text-slate-500 text-sm">© {new Date().getFullYear()}</span>
          </div>
          
          <div className="flex space-x-6">
            {/* <a href="#" className="text-slate-500 hover:text-white transition-colors"><Github className="w-5 h-5" /></a> */}
            <a href="https://www.linkedin.com/in/roshankumar2002/" className="text-slate-500 hover:text-blue-400 transition-colors"><Linkedin className="w-5 h-5" /></a>
            {/* <a href="#" className="text-slate-500 hover:text-cyan-400 transition-colors"><Twitter className="w-5 h-5" /></a> */}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Contact;