
import React from 'react';
import { Bot, Linkedin, Instagram, Youtube, MapPin, Github, Twitter } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-[#0e1e25] pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-20">
          <div className="md:col-span-4 space-y-6">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 netlify-gradient rounded-lg flex items-center justify-center text-white">
                <Bot className="w-4 h-4" />
              </div>
              <span className="text-xl font-extrabold tracking-tight">MultiSolver<span className="text-netlify-cyan">AI</span></span>
            </div>
            <p className="text-[15px] text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
              The platform for modern intelligence. We empower developers and creators with cross-model AI integration and deep analysis tools.
            </p>
            <div className="flex items-center space-x-5">
              <Twitter className="w-5 h-5 text-slate-400 hover:text-netlify-blue cursor-pointer transition-colors" />
              <Github className="w-5 h-5 text-slate-400 hover:text-netlify-blue cursor-pointer transition-colors" />
              <Linkedin className="w-5 h-5 text-slate-400 hover:text-netlify-blue cursor-pointer transition-colors" />
            </div>
          </div>

          <div className="md:col-span-2 space-y-4">
            <h5 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Platform</h5>
            <ul className="space-y-3 text-[14px] font-bold text-slate-600 dark:text-slate-300">
              <li><a href="#" className="hover:text-netlify-blue transition-colors">Integrations</a></li>
              <li><a href="#" className="hover:text-netlify-blue transition-colors">API Docs</a></li>
              <li><a href="#" className="hover:text-netlify-blue transition-colors">Status</a></li>
              <li><a href="#" className="hover:text-netlify-blue transition-colors">Changelog</a></li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-4">
            <h5 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Resources</h5>
            <ul className="space-y-3 text-[14px] font-bold text-slate-600 dark:text-slate-300">
              <li><a href="#" className="hover:text-netlify-blue transition-colors">Community</a></li>
              <li><a href="#" className="hover:text-netlify-blue transition-colors">Case Studies</a></li>
              <li><a href="#" className="hover:text-netlify-blue transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-netlify-blue transition-colors">Newsletter</a></li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-6">
            <h5 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Stay Updated</h5>
            <p className="text-sm text-slate-500 font-medium">Subscribe to our weekly analysis of the AI landscape.</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="email@company.com" 
                className="flex-grow bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700 px-4 py-3 rounded-l-xl outline-none focus:ring-1 focus:ring-netlify-blue"
              />
              <button className="px-6 py-3 netlify-gradient text-white rounded-r-xl font-black text-sm transition-all hover:opacity-90">
                Join
              </button>
            </div>
          </div>
        </div>
        
        <div className="pt-12 border-t border-slate-100 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-sm text-slate-400 font-medium">
            &copy; {new Date().getFullYear()} MultiSolver AI. All rights reserved.
          </p>
          <div className="flex space-x-8 text-sm text-slate-400 font-medium">
            <a href="#" className="hover:text-slate-900 dark:hover:text-white transition-colors">Security</a>
            <a href="#" className="hover:text-slate-900 dark:hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-slate-900 dark:hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
