import React, { useState } from 'react';
import { Menu, X, Heart } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: '關於我們', href: '#about' },
    { name: '服務項目', href: '#services' },
    { name: '最新消息', href: '#stories' }, // Changed anchor to stories
    { name: '聯絡我們', href: '#contact' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-stone-100 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
            <div className="w-10 h-10 bg-brand-500 rounded-full flex items-center justify-center text-white">
              <Heart fill="currentColor" size={20} />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-xl text-brand-800 leading-tight">肯愛</span>
              <span className="text-xs text-stone-500 tracking-wider">社會服務協會</span>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-stone-600 hover:text-brand-600 font-medium transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
            {/* Moderate sized donate button as requested */}
            <button className="bg-brand-500 hover:bg-brand-600 text-white px-5 py-2.5 rounded-lg font-bold shadow-sm hover:shadow-md transform hover:-translate-y-0.5 transition-all duration-200 flex items-center gap-2">
              <Heart size={18} fill="currentColor" />
              立即捐款
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-stone-500 hover:text-brand-600 p-2 focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-stone-100 absolute w-full shadow-xl">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block px-3 py-3 text-base font-medium text-stone-600 hover:text-brand-600 hover:bg-brand-50 rounded-lg"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4 mt-4 border-t border-stone-100">
              <button className="w-full bg-brand-500 text-white px-4 py-3 rounded-xl font-bold flex justify-center items-center gap-2">
                <Heart size={18} fill="currentColor" />
                立即捐款
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};