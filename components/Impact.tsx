import React, { useEffect, useState, useRef } from 'react';
import { Stat } from '../types';
import { FileText } from 'lucide-react';

const AnimatedNumber = ({ value }: { value: number }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isInView) return;

    let startTime: number;
    const duration = 2000; // 2 seconds

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      // Easing function for smooth animation
      const easeOutQuart = (x: number): number => 1 - Math.pow(1 - x, 4);
      
      setCount(Math.floor(easeOutQuart(progress) * value));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, value]);

  return <span ref={ref}>{count.toLocaleString()}</span>;
};

export const Impact: React.FC = () => {
  const stats: Stat[] = [
    { id: 1, value: 156, suffix: '位', label: '陪伴中輟生' },
    { id: 2, value: 1200, suffix: '+', label: '心理諮詢時數' },
    { id: 3, value: 89, suffix: '個', label: '支持弱勢家庭' },
    { id: 4, value: 10000, suffix: '+', label: '服務人次' },
  ];

  return (
    <section className="py-20 bg-brand-800 text-white relative overflow-hidden">
      {/* Pattern overlay */}
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
      <div className="absolute -left-20 top-20 w-64 h-64 bg-brand-500 rounded-full blur-3xl opacity-20"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">2024 年，因為有您</h2>
        <p className="text-brand-100 mb-12 max-w-2xl mx-auto">您的每一份支持都轉化為實際的行動，讓我們能持續陪伴需要幫助的朋友。</p>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16 border-t border-brand-700 pt-12">
          {stats.map((stat) => (
            <div key={stat.id} className="p-2">
              <div className="text-4xl md:text-5xl font-extrabold mb-2 text-brand-200 tabular-nums">
                <AnimatedNumber value={stat.value} />
                <span className="text-3xl ml-1">{stat.suffix}</span>
              </div>
              <div className="text-brand-100 font-medium text-sm md:text-base">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* CTA changed to Trust Building as requested */}
        <div className="inline-flex flex-col items-center">
          <a href="#report" className="group inline-flex items-center gap-2 text-white hover:text-brand-200 transition-colors border-b border-transparent hover:border-brand-200 pb-1">
             <FileText size={18} />
             <span className="font-bold">了解我們如何使用您的捐款</span>
          </a>
        </div>
      </div>
    </section>
  );
};