import React from 'react';
import { ArrowRight, Sparkles, BookOpen } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-warm-50 pt-16 pb-20 md:pt-28 md:pb-32">
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-brand-200 rounded-full blur-3xl opacity-30 mix-blend-multiply animate-pulse"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-warm-200 rounded-full blur-3xl opacity-40 mix-blend-multiply"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-6 text-center md:text-left order-2 md:order-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-100 text-brand-700 text-sm font-semibold mb-2">
              <Sparkles size={16} />
              <span>陪伴憂鬱，您不孤單</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-stone-800 leading-tight">
              勇敢寫信，<br />
              給<span className="text-brand-500 relative inline-block mx-2">
                自己
                <svg className="absolute w-full h-3 -bottom-1 left-0 text-brand-300 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                   <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                </svg>
              </span>
              與
              <span className="text-brand-500 relative inline-block mx-2">
                 他人
                <svg className="absolute w-full h-3 -bottom-1 left-0 text-brand-300 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                   <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                </svg>
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-stone-600 max-w-lg mx-auto md:mx-0 leading-relaxed">
              換一個角度，點亮生命的微光。
            </p>

            {/* Changed CTAs as requested: No direct "Donate" here */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-4">
              <button className="px-8 py-3.5 bg-brand-500 hover:bg-brand-600 text-white rounded-lg font-bold shadow-lg shadow-brand-200 transition-all hover:-translate-y-1 text-lg flex items-center justify-center gap-2">
                了解我們的服務
                <ArrowRight size={20} />
              </button>
              <button className="px-8 py-3.5 bg-transparent border-2 border-brand-200 hover:border-brand-400 text-brand-700 rounded-lg font-bold transition-all hover:bg-brand-50 text-lg flex items-center justify-center gap-2">
                <BookOpen size={20} />
                閱讀更多故事
              </button>
            </div>
          </div>

          <div className="relative order-1 md:order-2">
            <div className="relative rounded-2xl overflow-hidden shadow-xl transform rotate-2 hover:rotate-0 transition-transform duration-500 aspect-[4/3]">
              <img 
                src="https://picsum.photos/id/65/800/600" 
                alt="Support group counseling" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};