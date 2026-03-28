import React from 'react';
import { GraduationCap, Star } from 'lucide-react';

export const PosterOne = () => {
  return (
    <div id="poster-1" className="w-[210mm] h-[297mm] bg-white p-12 flex flex-col items-center justify-between border-[16px] border-blue-500 relative overflow-hidden font-sans poster-shadow mx-auto">
      {/* Background Elements */}
      <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-yellow-400 rounded-full opacity-20 blur-3xl" />
      <div className="absolute bottom-[-10%] left-[-10%] w-64 h-64 bg-blue-400 rounded-full opacity-20 blur-3xl" />
      
      {/* Header */}
      <div className="w-full flex justify-between items-start z-10">
        <div className="flex flex-col items-center">
          <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center text-white mb-2">
            <Star size={40} fill="currentColor" />
          </div>
          <span className="text-sm font-bold text-blue-800">متوسطة الشراع الأولى</span>
        </div>
        <div className="text-right">
          <h3 className="text-blue-600 font-bold text-xl">تحدي نافس 2026</h3>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-col items-center text-center z-10 flex-grow justify-center gap-8">
        <div className="relative">
          <div className="bg-yellow-100 p-6 rounded-full animate-float">
             <GraduationCap size={120} className="text-blue-600" />
          </div>
          <div className="absolute -top-4 -right-4 bg-red-500 text-white px-4 py-2 rounded-full font-black text-xl rotate-12 shadow-lg">
            بدأ الآن!
          </div>
        </div>

        <div className="space-y-4">
          <h1 className="text-7xl font-black text-blue-900 leading-tight">
            تحدّي نافس: <br />
            <span className="text-blue-600">من ستثبت قوتها؟</span>
          </h1>
          
          <div className="bg-blue-900 text-white px-8 py-4 rounded-2xl inline-block shadow-xl">
            <p className="text-3xl font-bold">الأحد 5 / 4 / 2026</p>
          </div>
        </div>

        <div className="space-y-6 max-w-2xl">
          <p className="text-4xl font-bold text-stone-700 italic">من ستتجاوز نفسها؟</p>
          <div className="h-1 w-32 bg-yellow-400 mx-auto rounded-full" />
          <p className="text-3xl font-semibold text-stone-600 leading-relaxed">
            إما اجتهاد يرفعك… <br />
            أو تهاون يؤخرك
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="w-full text-center z-10 mt-8">
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-6 px-12 rounded-full inline-block shadow-2xl transform hover:scale-105 transition-transform">
          <p className="text-4xl font-black">ابدئي الآن، وكوني من الأوائل</p>
        </div>
      </div>
      
      {/* Decorative dots */}
      <div className="absolute top-1/2 left-4 grid grid-cols-2 gap-2 opacity-20">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="w-2 h-2 bg-blue-600 rounded-full" />
        ))}
      </div>
    </div>
  );
};
