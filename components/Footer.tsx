import React from 'react';
import { Heart, Facebook, Instagram, Mail, Phone, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-900 text-stone-300 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand & About */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-white">
              <div className="w-8 h-8 bg-brand-600 rounded-full flex items-center justify-center">
                <Heart fill="currentColor" size={16} />
              </div>
              <span className="font-bold text-xl">肯愛社會服務協會</span>
            </div>
            <p className="text-sm leading-relaxed text-stone-400">
              我們致力於憂鬱症防治、心理健康推廣，並陪伴弱勢族群走過生命低谷。這裡有光，有愛，有希望。
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center hover:bg-brand-600 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center hover:bg-brand-600 transition-colors">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h3 className="text-white font-bold text-lg">聯絡我們</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="mt-1 text-brand-500 flex-shrink-0" />
                <span>台北市南港區忠孝東路六段465號2樓</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-brand-500 flex-shrink-0" />
                <span>(02) 2789-3310</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-brand-500 flex-shrink-0" />
                <span>info@canlove.org.tw</span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="text-white font-bold text-lg">快速連結</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-brand-400 transition-colors">關於我們</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">服務項目</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">財務公開</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">最新消息</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">隱私權政策</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-6">
            <h3 className="text-white font-bold text-lg">訂閱電子報</h3>
            <p className="text-xs text-stone-400">
              訂閱我們的故事，接收溫暖與希望。
            </p>
            <form className="flex flex-col gap-2">
              <input 
                type="email" 
                placeholder="您的 Email" 
                className="bg-stone-800 border border-stone-700 text-white px-4 py-2 rounded-lg focus:outline-none focus:border-brand-500 text-sm"
              />
              <button className="bg-brand-600 hover:bg-brand-700 text-white px-4 py-2 rounded-lg font-bold text-sm transition-colors">
                訂閱
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-stone-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-stone-500">
          <p>&copy; 2024 肯愛社會服務協會 All Rights Reserved.</p>
          <div className="flex gap-4">
             <span>立案字號：台內社字第 093004xxxx 號</span>
             <span>勸募許可文號：衛部救字第 112136xxxx 號</span>
          </div>
        </div>
      </div>
    </footer>
  );
};