import React from 'react';
import { Award, CheckCircle, FileText, HeartHandshake } from 'lucide-react';

export const Trust: React.FC = () => {
  return (
    <section className="py-16 bg-white border-t border-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold text-stone-800">為什麼選擇肯愛？</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 bg-stone-100 rounded-full flex items-center justify-center text-stone-600 mb-3">
              <Award size={24} />
            </div>
            <h3 className="font-bold text-stone-800 mb-1">20 年專業服務</h3>
            <p className="text-sm text-stone-500">深耕台灣，專注心理健康領域</p>
          </div>
          
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 bg-stone-100 rounded-full flex items-center justify-center text-stone-600 mb-3">
              <HeartHandshake size={24} />
            </div>
            <h3 className="font-bold text-stone-800 mb-1">服務萬人見證</h3>
            <p className="text-sm text-stone-500">每年陪伴超過 10,000 人次</p>
          </div>

          <div className="flex flex-col items-center">
             <div className="w-12 h-12 bg-stone-100 rounded-full flex items-center justify-center text-stone-600 mb-3">
              <FileText size={24} />
            </div>
            <h3 className="font-bold text-stone-800 mb-1">財務公開透明</h3>
            <p className="text-sm text-stone-500">定期發布年度報告與徵信錄</p>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-12 h-12 bg-stone-100 rounded-full flex items-center justify-center text-stone-600 mb-3">
              <CheckCircle size={24} />
            </div>
            <h3 className="font-bold text-stone-800 mb-1">合法立案組織</h3>
            <p className="text-sm text-stone-500">衛福部勸募許可，捐款可抵稅</p>
          </div>
        </div>

        <div className="text-center mt-12">
          <a href="#" className="text-brand-600 font-bold hover:underline text-sm">
            查看我們的 2023 年度報告 &rarr;
          </a>
        </div>
      </div>
    </section>
  );
};