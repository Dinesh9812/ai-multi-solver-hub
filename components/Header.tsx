
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Bot, Menu, X, LayoutDashboard, ChevronRight } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';

export const Header: React.FC = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();

  const navItems = [
    { name: 'Solutions', path: '/' },
    { name: 'Tools', path: '/directory' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="sticky top-0 z-50 glass-nav border-b border-slate-100 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex items-center space-x-2.5 group">
            <div className="w-9 h-9 netlify-gradient rounded-lg flex items-center justify-center text-white shadow-lg shadow-netlify-cyan/20">
              <Bot className="w-5 h-5" />
            </div>
            <span className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              MultiSolver<span className="text-netlify-cyan">AI</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-10">
            <div className="flex items-center space-x-8">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`text-[15px] font-semibold transition-colors hover:text-netlify-blue ${
                    location.pathname === item.path ? 'text-netlify-blue' : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </div>
            
            <div className="h-6 w-[1px] bg-slate-200 dark:bg-slate-800 mx-2"></div>

            <div className="flex items-center space-x-4">
              <ThemeToggle />
              <Link to="/dashboard" className="text-sm font-bold px-5 py-2.5 rounded-full border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all">
                Sign in
              </Link>
              <Link to="/checkout" className="text-sm font-bold px-5 py-2.5 rounded-full netlify-gradient text-white shadow-md shadow-netlify-blue/20 hover:opacity-90 transition-all">
                Get Started
              </Link>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-4">
            <ThemeToggle />
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-slate-600 dark:text-slate-400">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white dark:bg-[#0e1e25] border-b border-slate-100 dark:border-slate-800 py-6 px-6 space-y-4">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-between text-lg font-bold text-slate-900 dark:text-white"
            >
              {item.name}
              <ChevronRight className="w-5 h-5 text-slate-300" />
            </Link>
          ))}
          <div className="pt-4 space-y-3">
             <Link to="/dashboard" onClick={() => setIsOpen(false)} className="block w-full text-center py-4 rounded-xl border border-slate-200 dark:border-slate-700 font-bold">
               Dashboard
             </Link>
             <Link to="/checkout" onClick={() => setIsOpen(false)} className="block w-full text-center py-4 rounded-xl netlify-gradient text-white font-bold">
               Get Started
             </Link>
          </div>
        </div>
      )}
    </nav>
  );
};
