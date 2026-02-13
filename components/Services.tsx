import React from 'react';
import { Users, Sun, Home, ShieldCheck, ArrowRight } from 'lucide-react';
import { Service } from '../types';

export const Services: React.FC = () => {
  const services: Service[] = [
    {
      id: 1,
      title: '心理諮商與陪伴',
      description: '讓情緒有出口，心靈有依靠。',
      icon: Users,
    },
    {
      id: 2,
      title: '憂鬱症防治推廣',
      description: '建立正確的心理健康觀念。',
      icon: Sun,
    },
    {
      id: 3,
      title: '弱勢家庭支持',
      description: '物資協助與社工關懷訪視。',
      icon: Home,
    },
    {
      id: 4,
      title: '自殺防治專線',
      description: '生命低谷時的一道光。',
      icon: ShieldCheck,
    },
  ];

  return (
    <section id="services" className="py-16 bg-brand-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-stone-800 mb-3">我們陪伴的每一步</h2>
          <p className="text-stone-600 max-w-2xl mx-auto">
            從心理支持到生活陪伴，我們用專業與愛陪您走過挑戰。
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <div 
              key={service.id} 
              className="group bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer flex flex-col items-center text-center border border-stone-100"
            >
              <div className="w-12 h-12 bg-brand-100 text-brand-600 rounded-full flex items-center justify-center mb-4 group-hover:bg-brand-500 group-hover:text-white transition-colors duration-300">
                <service.icon size={24} />
              </div>
              <h3 className="text-lg font-bold text-stone-800 mb-2">{service.title}</h3>
              <p className="text-stone-500 text-sm mb-4">
                {service.description}
              </p>
              <div className="mt-auto text-brand-600 font-bold text-xs flex items-center group-hover:gap-1 transition-all">
                了解詳情 <ArrowRight size={12} className="ml-1" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};