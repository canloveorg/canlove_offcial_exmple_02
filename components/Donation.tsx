import React, { useState } from 'react';
import { Heart } from 'lucide-react';

// Renamed from Donation to QuickDonate concept in UI
export const Donation: React.FC = () => {
  const [amount, setAmount] = useState<number | null>(null);

  const amounts = [500, 1000, 3000];

  return (
    <section className="py-16 bg-white border-b border-stone-100">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-stone-800 mb-3">支持我們的工作</h2>
        <p className="text-stone-600 mb-8">您的每一份心意，都能帶來實質改變。請選擇您想支持的金額：</p>

        <div className="bg-stone-50 p-6 rounded-2xl shadow-inner mb-6">
          <div className="grid grid-cols-3 gap-3 mb-4">
            {amounts.map((opt) => (
              <button
                key={opt}
                onClick={() => setAmount(opt)}
                className={`py-3 rounded-lg font-bold text-lg transition-all ${
                  amount === opt
                    ? 'bg-brand-500 text-white shadow-md'
                    : 'bg-white text-stone-600 border border-stone-200 hover:border-brand-500 hover:text-brand-500'
                }`}
              >
                ${opt}
              </button>
            ))}
          </div>
          <div className="relative">
             <span className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-500 font-bold">$</span>
             <input 
               type="number" 
               placeholder="輸入自訂金額" 
               className="w-full pl-8 pr-4 py-3 rounded-lg border border-stone-200 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 bg-white"
               onChange={(e) => setAmount(Number(e.target.value))}
             />
          </div>
        </div>

        <button className="w-full bg-brand-500 hover:bg-brand-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all transform active:scale-[0.99] flex items-center justify-center gap-2">
          <Heart size={20} fill="currentColor" />
          前往捐款
        </button>
        <p className="text-xs text-stone-400 mt-4">
          肯愛社會服務協會為合法立案之公益團體，您的捐款皆可開立抵稅收據。
        </p>
      </div>
    </section>
  );
};