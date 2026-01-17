import React, { useState } from 'react';
import { Search, Sparkles, Star, ThumbsUp, ChevronRight, Share2, ExternalLink, Loader2, Zap, LayoutGrid, Layers, Bot } from 'lucide-react';
import { FEATURED_EXAMPLES } from '../constants';
import { queryMultiAI } from '../services/geminiService';
import { SearchResponse, AIResult } from '../types';

const Home: React.FC = () => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<SearchResponse | null>(null);
  const [activeTab, setActiveTab] = useState(-1);

  const handleSearch = async (e?: React.FormEvent, customQuery?: string) => {
    if (e) e.preventDefault();
    const finalQuery = customQuery || query;
    if (!finalQuery.trim()) return;

    setData(null);
    setLoading(true);
    try {
      const response = await queryMultiAI(finalQuery);
      setData(response);
      setActiveTab(-1);
    } catch (err) {
      alert("Something went wrong with the AI multi-query. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#0e1e25]">
      {/* Hero Section */}
      <section className="relative pt-24 pb-20 px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto space-y-8 animate-slide-up">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700 text-[13px] font-bold text-slate-600 dark:text-slate-400">
            <span className="w-2 h-2 rounded-full netlify-gradient"></span>
            <span className="uppercase tracking-wider">MultiSolver Platform v3.0</span>
          </div>
          
          <h1 className="text-5xl sm:text-7xl font-[800] text-slate-900 dark:text-white tracking-tight leading-[1.1]">
            Solve any problem with <br />
            <span className="netlify-text-gradient">every AI model.</span>
          </h1>
          
          <p className="text-xl text-slate-500 dark:text-slate-400 max-w-2xl mx-auto font-medium">
            A specialized engine to aggregate, rank, and compare solutions from the world's most powerful AI tools in one unified interface.
          </p>

          <form onSubmit={handleSearch} className="relative max-w-3xl mx-auto mt-12 group">
            <div className="absolute -inset-1 netlify-gradient rounded-3xl blur opacity-20 group-focus-within:opacity-40 transition duration-500"></div>
            <div className="relative flex items-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-2 shadow-2xl overflow-hidden">
              <div className="pl-4">
                <Search className="w-6 h-6 text-slate-400" />
              </div>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="How do I architect a scalable microservices backend?"
                className="flex-grow bg-transparent border-none outline-none px-4 py-4 text-lg font-medium dark:text-white placeholder-slate-400"
              />
              <button
                type="submit"
                disabled={loading}
                className="px-8 py-4 netlify-gradient text-white rounded-xl font-extrabold transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 flex items-center space-x-2"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Zap className="w-5 h-5" />}
                <span>Analyze</span>
              </button>
            </div>
          </form>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {FEATURED_EXAMPLES.map((example, idx) => (
              <button
                key={idx}
                onClick={() => {
                    setQuery(example);
                    handleSearch(undefined, example);
                }}
                className="text-xs font-bold px-4 py-2 bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-700 rounded-full text-slate-500 hover:text-netlify-blue hover:border-netlify-blue/30 transition-all"
              >
                {example}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Results Container */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-32">
        {loading && (
          <div className="flex flex-col items-center justify-center py-20 space-y-6 animate-pulse">
            <div className="w-16 h-16 netlify-gradient rounded-2xl flex items-center justify-center">
              <Loader2 className="w-8 h-8 text-white animate-spin" />
            </div>
            <div className="text-center">
              <p className="text-xl font-bold text-slate-800 dark:text-slate-100">Comparing Intelligence</p>
              <p className="text-slate-500 dark:text-slate-400 font-medium">Crunching responses from 6 top-tier models...</p>
            </div>
          </div>
        )}

        {data && !loading && (
          <div className="mt-12 animate-slide-up">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              {/* Sidebar Navigation for Tools */}
              <div className="lg:col-span-3 space-y-2">
                <button
                  onClick={() => setActiveTab(-1)}
                  className={`w-full flex items-center justify-between p-4 rounded-xl text-[15px] font-bold transition-all ${
                    activeTab === -1 
                      ? 'bg-slate-100 dark:bg-slate-800 text-netlify-blue border-l-4 border-netlify-blue' 
                      : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800/40'
                  }`}
                >
                  <div className="flex items-center">
                    <Star className={`w-4 h-4 mr-3 ${activeTab === -1 ? 'fill-current' : ''}`} />
                    Consensus Best
                  </div>
                  <Sparkles className="w-4 h-4 opacity-40" />
                </button>
                <div className="pt-6 pb-2 px-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                  Individual Models
                </div>
                {data.results.map((res, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveTab(idx)}
                    className={`w-full flex items-center p-4 rounded-xl text-[15px] font-bold transition-all ${
                      activeTab === idx 
                        ? 'bg-slate-100 dark:bg-slate-800 text-netlify-blue border-l-4 border-netlify-blue' 
                        : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800/40'
                    }`}
                  >
                    <Layers className="w-4 h-4 mr-3 opacity-40" />
                    {res.toolName}
                  </button>
                ))}
              </div>

              {/* Main Content Pane */}
              <div className="lg:col-span-9">
                <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden min-h-[600px]">
                  {activeTab === -1 ? (
                    <div>
                      {/* Best Answer View */}
                      <div className="relative h-80 w-full overflow-hidden">
                        <img 
                          src={data.results[data.bestAnswerIndex].imageUrl} 
                          alt="Concept" 
                          className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
                        <div className="absolute bottom-8 left-10 text-white">
                          <div className="flex items-center space-x-3 mb-2">
                            <span className="px-3 py-1 rounded-full bg-netlify-cyan text-netlify-dark text-[10px] font-black uppercase tracking-widest">Selected Best</span>
                            <span className="text-sm font-bold text-slate-300">Analysis complete</span>
                          </div>
                          <h2 className="text-4xl font-extrabold tracking-tight">{data.results[data.bestAnswerIndex].toolName}</h2>
                        </div>
                      </div>

                      <div className="p-10 space-y-8">
                        <div className="flex items-center justify-between">
                          <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">Solution Overview</h3>
                          <div className="flex items-center space-x-4">
                            <button className="flex items-center space-x-2 text-sm font-bold text-slate-500 hover:text-slate-900 dark:hover:text-white">
                              <Share2 className="w-4 h-4" />
                              <span>Share</span>
                            </button>
                          </div>
                        </div>

                        <div className="prose dark:prose-invert max-w-none text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-medium whitespace-pre-line">
                          {data.results[data.bestAnswerIndex].answer}
                        </div>

                        <div className="bg-slate-50 dark:bg-slate-800/40 p-8 rounded-2xl border border-slate-100 dark:border-slate-800">
                          <h4 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-4">The Aggregator's verdict</h4>
                          <p className="text-slate-600 dark:text-slate-400 font-medium italic leading-relaxed">
                            "{data.summary}"
                          </p>
                        </div>

                        <div className="flex items-center space-x-4 pt-4">
                          <a 
                            href={data.results[data.bestAnswerIndex].link}
                            target="_blank"
                            className="px-10 py-4 netlify-gradient text-white rounded-xl font-black transition-all hover:scale-[1.02] shadow-xl shadow-netlify-blue/20"
                          >
                            Execute in {data.results[data.bestAnswerIndex].toolName}
                          </a>
                          <button className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-400 hover:text-brand-600 transition-colors">
                            <ThumbsUp className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col lg:flex-row h-full">
                      {/* Individual Tool View */}
                      <div className="lg:w-1/3 relative h-64 lg:h-auto overflow-hidden bg-slate-900">
                         <img 
                          src={data.results[activeTab].imageUrl} 
                          alt={data.results[activeTab].toolName}
                          className="absolute inset-0 w-full h-full object-cover opacity-80"
                         />
                         <div className="absolute inset-0 bg-gradient-to-r from-slate-900/40 to-transparent"></div>
                      </div>

                      <div className="lg:w-2/3 p-10 lg:p-14 space-y-8">
                        <div className="flex items-center justify-between">
                          <h2 className="text-3xl font-extrabold">{data.results[activeTab].toolName}</h2>
                          <div className="flex items-center space-x-2 text-netlify-cyan">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className={`w-4 h-4 ${i < Math.floor(data.results[activeTab].rating / 2) ? 'fill-current' : 'opacity-20'}`} />
                            ))}
                            <span className="text-sm font-bold text-slate-500">{(data.results[activeTab].rating).toFixed(1)}/10</span>
                          </div>
                        </div>
                        
                        <div className="prose dark:prose-invert max-w-none text-slate-600 dark:text-slate-400 text-lg leading-relaxed font-medium whitespace-pre-line">
                          {data.results[activeTab].answer}
                        </div>

                        <div className="pt-10 border-t border-slate-100 dark:border-slate-800 flex items-center space-x-6">
                          <a 
                            href={data.results[activeTab].link} 
                            target="_blank" 
                            className="flex items-center space-x-2 text-[15px] font-black text-slate-900 dark:text-white hover:text-netlify-blue transition-colors"
                          >
                            <span>Open on {data.results[activeTab].toolName}</span>
                            <ExternalLink className="w-4 h-4" />
                          </a>
                          <button className="text-[15px] font-black text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                            Copy response
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Modern SaaS Footer/Stats Section */}
      <section className="py-32 border-t border-slate-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl font-extrabold tracking-tight">Built for speed, <br />designed for precision.</h2>
              <p className="text-lg text-slate-500 font-medium">MultiSolver uses advanced neural heuristics to process queries across multiple model nodes, ensuring you never settle for an average answer.</p>
              <div className="grid grid-cols-2 gap-6 pt-4">
                 <div>
                    <p className="text-3xl font-black text-netlify-cyan">12+</p>
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">AI Integrations</p>
                 </div>
                 <div>
                    <p className="text-3xl font-black text-netlify-blue">0.8s</p>
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Average Latency</p>
                 </div>
              </div>
            </div>
            <div className="bg-slate-50 dark:bg-slate-800/50 p-10 rounded-[2.5rem] border border-slate-100 dark:border-slate-700 relative">
               <div className="absolute -top-6 -right-6 w-24 h-24 netlify-gradient rounded-full blur-3xl opacity-20"></div>
               <div className="space-y-8">
                  {[
                    { title: "Consolidated Workflows", desc: "Access the entire AI ecosystem from a single endpoint.", icon: LayoutGrid },
                    { title: "Contextual Ranking", desc: "Our proprietary algorithm ranks answers based on your specific intent.", icon: Layers },
                    { title: "Developer First", desc: "Exportable responses and direct tool links for faster execution.", icon: Bot },
                  ].map((feat, i) => (
                    <div key={i} className="flex space-x-5">
                       <div className="flex-none w-12 h-12 bg-white dark:bg-slate-900 rounded-xl flex items-center justify-center border border-slate-100 dark:border-slate-700 shadow-sm">
                          <feat.icon className="w-6 h-6 text-netlify-blue" />
                       </div>
                       <div>
                          <h4 className="text-[17px] font-bold mb-1">{feat.title}</h4>
                          <p className="text-sm text-slate-500 font-medium">{feat.desc}</p>
                       </div>
                    </div>
                  ))}
               </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;