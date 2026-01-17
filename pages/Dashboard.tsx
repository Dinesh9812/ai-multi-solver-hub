
import React from 'react';
import { User, CreditCard, History, Settings, ExternalLink, Zap } from 'lucide-react';

const Dashboard: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar */}
          <aside className="w-full md:w-64 space-y-2">
            {[
              { icon: User, label: 'Profile', active: true },
              { icon: History, label: 'Search History', active: false },
              { icon: CreditCard, label: 'Subscription & Billing', active: false },
              { icon: Settings, label: 'Settings', active: false },
            ].map((item, i) => (
              <button 
                key={i} 
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${item.active ? 'bg-brand-600 text-white shadow-lg shadow-brand-500/30' : 'text-slate-600 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-800'}`}
              >
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            ))}
          </aside>

          {/* Main Content */}
          <div className="flex-grow space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
                <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Current Plan</p>
                <h3 className="text-2xl font-bold mb-4">Free Plan</h3>
                <button className="text-brand-600 text-sm font-bold flex items-center">
                  Upgrade to Pro <Zap className="w-3 h-3 ml-1 fill-current" />
                </button>
              </div>
              <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
                <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Total Searches</p>
                <h3 className="text-2xl font-bold mb-4">42 / 50</h3>
                <div className="w-full h-2 bg-slate-100 dark:bg-slate-700 rounded-full">
                  <div className="w-[84%] h-full bg-brand-600 rounded-full" />
                </div>
              </div>
              <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700">
                <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Saved Answers</p>
                <h3 className="text-2xl font-bold mb-4">12</h3>
                <button className="text-slate-500 text-sm font-medium">View all</button>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700 overflow-hidden">
              <div className="px-8 py-6 border-b border-slate-50 dark:border-slate-700 flex items-center justify-between">
                <h2 className="text-xl font-bold">Recent Activity</h2>
                <button className="text-sm text-brand-600 font-bold">View History</button>
              </div>
              <div className="divide-y divide-slate-50 dark:divide-slate-700">
                {[
                  { query: "How to prepare for exams?", date: "2 hours ago", best: "ChatGPT" },
                  { query: "Python script for web scraping", date: "Yesterday", best: "Copilot" },
                  { query: "Best keto diet plan", date: "3 days ago", best: "Perplexity AI" },
                  { query: "Marketing strategy for SaaS", date: "Jan 12, 2024", best: "Jasper" },
                ].map((item, i) => (
                  <div key={i} className="px-8 py-6 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-colors cursor-pointer">
                    <div>
                      <h4 className="font-semibold text-slate-900 dark:text-white mb-1">{item.query}</h4>
                      <p className="text-xs text-slate-500">{item.date} • Best answer: {item.best}</p>
                    </div>
                    <ExternalLink className="w-5 h-5 text-slate-300" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
