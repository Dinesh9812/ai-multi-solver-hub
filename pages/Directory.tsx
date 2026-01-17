
import React, { useState } from 'react';
import { AI_TOOLS } from '../constants';
import { ExternalLink, Search, Filter } from 'lucide-react';

const Directory: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Text', 'Image', 'Video', 'Code', 'Research'];
  
  const filteredTools = AI_TOOLS.filter(tool => 
    (filter === 'All' || tool.category === filter) &&
    (tool.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
     tool.description.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold mb-4">AI Tools Directory</h1>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Discover and explore the top artificial intelligence tools integrated into our ecosystem.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-4 mb-10 items-center justify-between">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search tools..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-brand-500 transition-all outline-none"
            />
          </div>
          <div className="flex overflow-x-auto gap-2 pb-2 md:pb-0 scrollbar-hide w-full md:w-auto">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full whitespace-nowrap font-medium transition-all ${
                  filter === cat 
                    ? 'bg-brand-600 text-white' 
                    : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:border-brand-500'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredTools.map(tool => (
            <div key={tool.id} className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 p-6 flex flex-col hover:shadow-xl transition-all group">
              <div className="flex items-center space-x-4 mb-4">
                <img src={tool.logo} alt={tool.name} className="w-12 h-12 rounded-xl object-cover" />
                <div>
                  <h3 className="font-bold group-hover:text-brand-600 transition-colors">{tool.name}</h3>
                  <span className="text-xs px-2 py-0.5 bg-slate-100 dark:bg-slate-700 rounded-full text-slate-500 dark:text-slate-400">{tool.category}</span>
                </div>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-6 flex-grow">
                {tool.description}
              </p>
              <div className="flex items-center justify-between pt-4 border-t border-slate-50 dark:border-slate-700">
                <span className="text-xs font-semibold text-brand-600">{tool.pricing}</span>
                <a 
                  href={tool.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center space-x-1 text-sm font-medium text-slate-900 dark:text-white hover:text-brand-600"
                >
                  <span>Open Tool</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {filteredTools.length === 0 && (
          <div className="text-center py-20">
            <p className="text-slate-500">No tools found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Directory;
