
import React, { useState } from 'react';
import { Check, X, Shield, Zap, Globe, MessageSquare } from 'lucide-react';
import { Link } from 'react-router-dom';

const Pricing: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  const plans = [
    {
      name: 'Starter',
      price: 'Free',
      desc: 'Perfect for exploring AI capabilities.',
      features: [
        '50 searches per month',
        'Compare 3 AI models',
        'Basic ranking algorithm',
        'Access to AI Directory',
        'Community Support'
      ],
      notIncluded: [
        'Ad-free experience',
        'Premium ranking logic',
        'Priority support',
        'Custom tool integration'
      ],
      cta: 'Get Started',
      link: '/dashboard'
    },
    {
      name: 'Pro',
      price: billingCycle === 'monthly' ? '$19' : '$14',
      popular: true,
      desc: 'The best value for power users.',
      features: [
        'Unlimited searches',
        'Compare all 12+ AI models',
        'Advanced ranking logic',
        'Ad-free experience',
        'Priority email support',
        'API access (limited)',
        'Early access to new models'
      ],
      notIncluded: [],
      cta: 'Go Pro',
      link: '/checkout'
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      desc: 'Tailored solutions for large teams.',
      features: [
        'Everything in Pro',
        'Custom model fine-tuning',
        'Dedicated account manager',
        'On-premise deployment',
        'SLA guarantees',
        'Team management dashboard'
      ],
      notIncluded: [],
      cta: 'Contact Sales',
      link: '/contact'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold mb-4">Simple, Transparent Pricing</h1>
          <p className="text-slate-600 dark:text-slate-400 mb-8 max-w-2xl mx-auto">
            Choose the plan that's right for your creative needs. Upgrade, downgrade, or cancel anytime.
          </p>
          
          <div className="flex items-center justify-center space-x-4">
            <span className={`text-sm font-medium ${billingCycle === 'monthly' ? 'text-slate-900 dark:text-white' : 'text-slate-500'}`}>Monthly</span>
            <button 
              onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
              className="relative w-14 h-7 bg-slate-200 dark:bg-slate-700 rounded-full transition-colors"
            >
              <div className={`absolute top-1 left-1 w-5 h-5 bg-brand-600 rounded-full transition-transform ${billingCycle === 'yearly' ? 'translate-x-7' : 'translate-x-0'}`} />
            </button>
            <div className="flex items-center space-x-2">
              <span className={`text-sm font-medium ${billingCycle === 'yearly' ? 'text-slate-900 dark:text-white' : 'text-slate-500'}`}>Yearly</span>
              <span className="text-xs font-bold text-green-500 px-2 py-0.5 bg-green-50 dark:bg-green-900/20 rounded-full">Save 25%</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <div key={i} className={`relative bg-white dark:bg-slate-800 rounded-3xl p-8 border ${plan.popular ? 'border-brand-500 shadow-2xl scale-105 z-10' : 'border-slate-100 dark:border-slate-700 shadow-xl'}`}>
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-brand-600 text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-widest">
                  Most Popular
                </div>
              )}
              <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">{plan.desc}</p>
              <div className="flex items-baseline mb-8">
                <span className="text-4xl font-extrabold">{plan.price}</span>
                {plan.price !== 'Free' && plan.price !== 'Custom' && (
                  <span className="text-slate-500 dark:text-slate-400 ml-1">/mo</span>
                )}
              </div>
              <Link to={plan.link} className={`block w-full text-center py-4 rounded-xl font-bold transition-all mb-8 ${plan.popular ? 'bg-brand-600 text-white hover:bg-brand-700' : 'bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-slate-600'}`}>
                {plan.cta}
              </Link>
              <div className="space-y-4">
                {plan.features.map((feature, j) => (
                  <div key={j} className="flex items-start space-x-3">
                    <Check className="w-5 h-5 text-green-500 flex-none mt-0.5" />
                    <span className="text-sm text-slate-600 dark:text-slate-300">{feature}</span>
                  </div>
                ))}
                {plan.notIncluded.map((feature, j) => (
                  <div key={j} className="flex items-start space-x-3 opacity-50">
                    <X className="w-5 h-5 text-slate-400 flex-none mt-0.5" />
                    <span className="text-sm text-slate-600 dark:text-slate-300">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Pricing;
