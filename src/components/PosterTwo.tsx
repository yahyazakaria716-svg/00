import React from 'react';
import { Rocket, Zap, Target } from 'lucide-react';

export const PosterTwo = () => {
  return (
    <div id="poster-2" className="w-[210mm] h-[297mm] bg-stone-900 p-12 flex flex-col items-center justify-between border-[16px] border-orange-500 relative overflow-hidden font-sans poster-shadow mx-auto text-white">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-[20%] left-[10%] w-96 h-96 bg-orange-600 rounded-full blur-[120px]" />
        <div className="absolute bottom-[20%] right-[10%] w-96 h-96 bg-red-600 rounded-full blur-[120px]" />
      </div>
      
      {/* Header */}
      <div className="w-full flex justify-between items-center z-10">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-orange-600 rounded-xl flex items-center justify-center rotate-3 shadow-lg">
            <Target size={32} />
          </div>
          <span className="text-lg font-black tracking-wider uppercase">متوسطة الشراع الأولى</span>
        </div>
        <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-lg border border-white/20">
          <p className="text-orange-400 font-bold">نافس 2026</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-col items-center text-center z-10 flex-grow justify-center gap-12 w-full">
        <div className="relative">
          <div className="bg-gradient-to-br from-orange-500 to-red-600 p-8 rounded-3xl shadow-2xl transform -rotate-3 animate-float">
             <Rocket size={100} className="text-white" />
          </div>
          <div className="absolute -bottom-6 -right-6 bg-yellow-400 text-black px-6 py-2 rounded-full font-black text-2xl shadow-xl">
            انطلاق!
          </div>
        </div>

        <div className="space-y-6">
          <h1 className="text-8xl font-black tracking-tighter leading-none">
            تحدّي نافس: <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-yellow-300">لا وقت للأعذار</span>
          </h1>
          
          <div className="inline-flex items-center gap-4 bg-white text-black px-10 py-5 rounded-full shadow-[0_0_30px_rgba(255,255,255,0.3)]">
            <Zap size={32} className="text-orange-600" />
            <p className="text-4xl font-black">الأحد 5 / 4 / 2026</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 w-full max-w-2xl">
          <div className="bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-sm">
            <p className="text-4xl font-bold mb-6">هل ستختارين الراحة… أم التميّز؟</p>
            <div className="flex justify-center gap-12">
              <div className="text-center">
                <p className="text-orange-400 text-2xl font-black">دقيقة تركيز</p>
                <p className="text-sm opacity-60 mt-1">خطوة نحو القمة</p>
              </div>
              <div className="w-px h-12 bg-white/20" />
              <div className="text-center">
                <p className="text-yellow-400 text-2xl font-black">مراجعة اليوم</p>
                <p className="text-sm opacity-60 mt-1">تفوق غدًا</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="w-full text-center z-10 mt-8">
        <div className="max-w-3xl mx-auto">
          <p className="text-3xl font-bold leading-relaxed text-stone-300">
            أثبتي لنفسك قبل أي أحد أنكِ قادرة… <br />
            <span className="text-white text-4xl font-black mt-2 block">وأنكِ تستحقين الأفضل</span>
          </p>
        </div>
      </div>

      {/* Decorative Grid */}
      <div className="absolute inset-0 opacity-5 pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
    </div>
  );
};
