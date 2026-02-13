import React from 'react';
import { NewsItem } from '../types';
import { Clock, ArrowRight } from 'lucide-react';

export const News: React.FC = () => {
  const stories: NewsItem[] = [
    {
      id: 1,
      title: '如何陪伴憂鬱症朋友？心理師的 5 個建議',
      date: '2024.05.20',
      category: '心理科普',
      summary: '當身邊的親友陷入情緒低谷，我們該如何提供適當的關懷？避免說出「加油」，而是用傾聽代替建議...',
      image: 'https://picsum.photos/id/342/800/600',
      readTime: '5 分鐘閱讀'
    },
    {
      id: 2,
      title: '中輟少年阿明的故事：從放棄到重新站起',
      date: '2024.05.15',
      category: '個案故事',
      summary: '「我以為沒人會在乎我。」15歲的阿明因為家庭變故離開校園，直到遇見了肯愛的社工，生命開始有了轉機。',
      image: 'https://picsum.photos/id/102/800/600',
      readTime: '8 分鐘閱讀'
    },
    {
      id: 3,
      title: '職場壓力大？3 個照顧心理健康的方法',
      date: '2024.05.10',
      category: '自我療癒',
      summary: '高工時、高壓力的環境下，我們常忘了照顧自己的心。心理師教你透過簡單的呼吸練習，找回內在平靜。',
      image: 'https://picsum.photos/id/431/800/600',
      readTime: '4 分鐘閱讀'
    }
  ];

  return (
    <section id="stories" className="py-20 bg-white border-b border-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4">
           <div>
             <h2 className="text-3xl font-bold text-stone-800 mb-2">近期故事與消息</h2>
             <p className="text-stone-600">真實的陪伴，溫暖的改變。透過閱讀，更了解我們的工作。</p>
           </div>
           <button className="hidden md:flex px-6 py-2 border border-brand-200 rounded-full text-brand-700 hover:bg-brand-50 transition-colors text-sm font-bold items-center gap-2">
             查看更多文章 <ArrowRight size={16} />
           </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {stories.map((item) => (
            <article key={item.id} className="group cursor-pointer flex flex-col h-full bg-white rounded-2xl hover:shadow-xl transition-all duration-300 border border-stone-100 hover:border-brand-100 overflow-hidden">
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-brand-700 shadow-sm">
                  {item.category}
                </div>
              </div>
              
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center gap-2 text-stone-400 text-xs mb-3">
                  <Clock size={14} />
                  <span>{item.readTime}</span>
                  <span>•</span>
                  <span>{item.date}</span>
                </div>
                
                <h3 className="text-xl font-bold text-stone-800 mb-3 group-hover:text-brand-600 transition-colors leading-snug">
                  {item.title}
                </h3>
                <p className="text-stone-600 text-sm line-clamp-3 leading-relaxed mb-4 flex-grow">
                  {item.summary}
                </p>
                
                <div className="mt-auto pt-4 border-t border-stone-50">
                  <span className="text-brand-600 font-bold text-sm flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    閱讀全文 <ArrowRight size={16} />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 md:hidden text-center">
            <button className="px-6 py-3 w-full border border-brand-200 rounded-lg text-brand-700 font-bold">
             查看更多文章
           </button>
        </div>
      </div>
    </section>
  );
};