
import React, { useState } from 'react';
import { CreditCard, ShieldCheck, Lock, CheckCircle } from 'lucide-react';

const Checkout: React.FC = () => {
  const [step, setStep] = useState(1);

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
  };

  if (step === 2) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center p-4">
        <div className="max-w-md w-full text-center bg-white dark:bg-slate-800 p-12 rounded-3xl shadow-2xl border border-slate-100 dark:border-slate-700">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce">
            <CheckCircle className="w-10 h-10" />
          </div>
          <h2 className="text-3xl font-extrabold mb-4">Payment Successful!</h2>
          <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
            Welcome to AI Multi-Solver Pro. Your premium features are now active. A confirmation email has been sent to your inbox.
          </p>
          <a href="#/dashboard" className="block w-full py-4 bg-brand-600 text-white rounded-xl font-bold hover:bg-brand-700 transition-all">
            Go to Dashboard
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-extrabold mb-12 flex items-center">
            <Lock className="w-6 h-6 mr-3 text-slate-400" />
            Secure Checkout
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-8">
            {/* Payment Methods */}
            <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-lg border border-slate-100 dark:border-slate-700">
              <h3 className="text-xl font-bold mb-6 flex items-center">
                <CreditCard className="w-5 h-5 mr-2 text-brand-600" />
                Payment Information
              </h3>
              <form onSubmit={handlePay} className="space-y-6">
                <div className="space-y-4">
                    <label className="block text-sm font-medium">Cardholder Name</label>
                    <input required type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 outline-none focus:ring-2 focus:ring-brand-500" placeholder="John Doe" />
                </div>
                <div className="space-y-4">
                    <label className="block text-sm font-medium">Card Number</label>
                    <div className="relative">
                        <input required type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 outline-none focus:ring-2 focus:ring-brand-500" placeholder="0000 0000 0000 0000" />
                        <CreditCard className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-4">
                        <label className="block text-sm font-medium">Expiry Date</label>
                        <input required type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 outline-none focus:ring-2 focus:ring-brand-500" placeholder="MM/YY" />
                    </div>
                    <div className="space-y-4">
                        <label className="block text-sm font-medium">CVV</label>
                        <input required type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 outline-none focus:ring-2 focus:ring-brand-500" placeholder="123" />
                    </div>
                </div>
                <button type="submit" className="w-full py-4 bg-brand-600 text-white rounded-xl font-bold hover:bg-brand-700 transition-all shadow-lg shadow-brand-500/30">
                  Pay $19.00
                </button>
              </form>
            </div>
          </div>

          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-lg border border-slate-100 dark:border-slate-700">
              <h3 className="text-xl font-bold mb-6">Order Summary</h3>
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Pro Plan (Monthly)</span>
                  <span className="font-bold">$19.00</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Tax</span>
                  <span className="font-bold">$0.00</span>
                </div>
                <div className="pt-4 border-t border-slate-100 dark:border-slate-700 flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span className="text-brand-600">$19.00</span>
                </div>
              </div>
              <div className="flex items-center text-xs text-slate-500">
                <ShieldCheck className="w-4 h-4 mr-1 text-green-500" />
                256-bit Secure Encryption
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
