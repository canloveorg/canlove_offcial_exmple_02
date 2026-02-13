import React, { useState, useEffect } from 'react';
import { Heart } from 'lucide-react';

export const FloatingDonate: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      // Increased threshold to 1500 (approx after Quick Donate section)
      if (window.scrollY > 1500) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  return (
    <div 
      className={`fixed bottom-6 right-6 z-40 transition-all duration-500 transform ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
      }`}
    >
      <button className="bg-alert-500 hover:bg-alert-600 text-white w-14 h-14 md:w-auto md:h-auto md:px-6 md:py-3 rounded-full font-bold shadow-2xl flex items-center justify-center gap-2 group animate-bounce-subtle">
        <Heart fill="currentColor" size={24} className="group-hover:scale-110 transition-transform" />
        <span className="hidden md:inline text-lg">支持</span>
      </button>
    </div>
  );
};