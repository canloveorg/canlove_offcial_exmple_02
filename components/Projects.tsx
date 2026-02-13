import React from 'react';
import { Project } from '../types';
import { AlertCircle } from 'lucide-react';

export const Projects: React.FC = () => {
  const projects: Project[] = [
    {
      id: 1,
      title: '陪伴 10 位中輟少年重返校園',
      description: '中輟不是壞孩子，只是迷了路。您的支持將提供課後輔導與技藝培訓，幫孩子找回自信。',
      raised: 130000,
      goal: 200000,
      image: 'https://picsum.photos/id/452/600/400',
    },
    {
      id: 2,
      title: '憂鬱症患者支持團體募資',
      description: '團體治療能有效降低孤獨感。我們計畫開設 5 個新的支持團體，預計服務 60 個家庭。',
      raised: 45000,
      goal: 150000,
      image: 'https://picsum.photos/id/447/600/400',
    },
    {
      id: 3,
      title: '偏鄉心理健康巡迴講座',
      description: '資源匱乏的偏鄉更需要心理健康資源。我們將把專業心理師帶進深山部落。',
      raised: 88000,
      goal: 100000,
      image: 'https://picsum.photos/id/292/600/400',
    },
  ];

  const formatCurrency = (num: number) => {
    return new Intl.NumberFormat('zh-TW', { style: 'currency', currency: 'TWD', maximumFractionDigits: 0 }).format(num);
  };

  return (
    <section className="py-20 bg-warm-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-stone-800 mb-2">正在進行的希望故事</h2>
            <p className="text-stone-600">每個專案背後，都是等待改變的生命。</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project) => {
            const percent = Math.min((project.raised / project.goal) * 100, 100);
            const remaining = project.goal - project.raised;

            return (
              <div key={project.id} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col h-full border border-stone-100">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-stone-800 mb-3 line-clamp-2">{project.title}</h3>
                  <p className="text-stone-500 text-sm mb-6 line-clamp-3 flex-grow">
                    {project.description}
                  </p>

                  <div className="mb-6 space-y-2">
                    <div className="flex items-center gap-1 text-alert-500 font-bold text-sm animate-pulse">
                       <AlertCircle size={14} />
                       <span>還需 {formatCurrency(remaining)}</span>
                    </div>
                    
                    <div className="w-full bg-stone-100 rounded-full h-4 overflow-hidden shadow-inner">
                      <div 
                        className="bg-gradient-to-r from-brand-400 to-brand-500 h-full rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${percent}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-xs text-stone-500 mt-1">
                      <span className="font-bold text-stone-700">已募集 {formatCurrency(project.raised)}</span>
                      <span>目標 {formatCurrency(project.goal)}</span>
                    </div>
                  </div>

                  {/* Single CTA Button */}
                  <button className="w-full py-3 bg-brand-500 text-white rounded-lg hover:bg-brand-600 font-bold shadow-md hover:shadow-lg transition-all transform active:scale-95">
                    支持這個專案
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};