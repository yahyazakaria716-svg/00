import React, { useState } from 'react';
import { PosterOne } from './components/PosterOne';
import { PosterTwo } from './components/PosterTwo';
import { generatePosterImage } from './services/gemini';
import { Download, Image as ImageIcon, Loader2, Sparkles, Layout, ChevronLeft, ChevronRight, Star, Printer } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activePoster, setActivePoster] = useState<1 | 2>(1);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handlePrint = () => {
    window.print();
  };

  const posterPrompts = {
    1: "A high-quality A4 educational poster for a school challenge. Colorful and attractive design. Includes a school logo placeholder and an avatar of a diligent female student. Large bold Arabic title 'تحدّي نافس: من ستثبت قوتها؟'. Details: 'تحدّي بدأ الآن', 'اختبار نافس يوم الأحد 5 / 4 / 2026'. Motivational text: 'من ستتجاوز نفسها؟' and 'إما اجتهاد يرفعك… أو تهاون يؤخرك'. Call to action: 'ابدئي الآن، وكوني من الأوائل'. Vibrant blue and yellow theme.",
    2: "A dynamic and enthusiastic A4 educational poster for a school challenge. Dark theme with orange and red accents. Includes a school logo placeholder and a rocket icon. Impactful bold Arabic title 'تحدّي نافس: لا وقت للأعذار'. Details: 'اختبار نافس: الأحد 5 / 4 / 2026'. Motivational text: 'هل ستختارين الراحة… أم التميّز؟', 'دقيقة تركيز = خطوة نحو القمة', 'مراجعة اليوم = تفوق غدًا'. Strong phrase: 'أثبتي لنفسك قبل أي أحد أنكِ قادرة… وأنكِ تستحقين الأفضل'. Cinematic lighting."
  };

  const handleGenerateImage = async () => {
    setIsGenerating(true);
    setError(null);
    setGeneratedImage(null);
    try {
      const imageUrl = await generatePosterImage(posterPrompts[activePoster]);
      setGeneratedImage(imageUrl);
    } catch (err) {
      setError("فشل إنشاء الصورة. يرجى التأكد من إعداد مفتاح API.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-stone-100 font-sans">
      {/* Navigation Header */}
      <header className="bg-white border-b border-stone-200 sticky top-0 z-50 px-6 py-4 flex justify-between items-center shadow-sm">
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 p-2 rounded-lg text-white">
            <Layout size={24} />
          </div>
          <h1 className="text-xl font-black text-stone-900">مصمم بوسترات نافس</h1>
        </div>
        
        <div className="flex items-center gap-2 bg-stone-100 p-1 rounded-xl">
          <button 
            onClick={() => { setActivePoster(1); setGeneratedImage(null); }}
            className={`px-6 py-2 rounded-lg font-bold transition-all ${activePoster === 1 ? 'bg-white text-blue-600 shadow-sm' : 'text-stone-500 hover:text-stone-700'}`}
          >
            التحدي الأول
          </button>
          <button 
            onClick={() => { setActivePoster(2); setGeneratedImage(null); }}
            className={`px-6 py-2 rounded-lg font-bold transition-all ${activePoster === 2 ? 'bg-white text-orange-600 shadow-sm' : 'text-stone-500 hover:text-stone-700'}`}
          >
            التحدي الأقوى
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Preview Section */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-black text-stone-800 flex items-center gap-2">
              <Sparkles className="text-yellow-500" />
              معاينة التصميم
            </h2>
            <p className="text-stone-500 text-sm">تصميم A4 احترافي</p>
          </div>

          <div className="relative group">
            <div className="overflow-auto max-h-[80vh] rounded-3xl border border-stone-200 bg-white p-8 shadow-2xl">
              <div className="scale-[0.6] origin-top transform transition-transform duration-500">
                {activePoster === 1 ? <PosterOne /> : <PosterTwo />}
              </div>
            </div>
          </div>
        </div>

        {/* Controls Section */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          <div className="bg-white rounded-3xl p-8 shadow-xl border border-stone-200 space-y-8">
            <div className="space-y-2">
              <h3 className="text-xl font-black text-stone-900">توليد صورة بالذكاء الاصطناعي</h3>
              <p className="text-stone-500 leading-relaxed">
                يمكنك تحويل هذا التصميم إلى صورة عالية الجودة باستخدام Gemini 3.1 Flash Image.
              </p>
            </div>

            <div className="flex gap-4">
              <button
                onClick={handleGenerateImage}
                disabled={isGenerating}
                className="flex-1 bg-stone-900 text-white py-5 rounded-2xl font-black text-xl flex items-center justify-center gap-3 hover:bg-stone-800 disabled:opacity-50 transition-all shadow-lg active:scale-95"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="animate-spin" />
                    جاري التوليد...
                  </>
                ) : (
                  <>
                    <ImageIcon />
                    توليد الصورة
                  </>
                )}
              </button>
              
              <button
                onClick={handlePrint}
                className="bg-white text-stone-900 border-2 border-stone-900 px-6 py-5 rounded-2xl font-black text-xl flex items-center justify-center gap-3 hover:bg-stone-50 transition-all shadow-lg active:scale-95"
              >
                <Printer />
                طباعة
              </button>
            </div>

            {error && (
              <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm font-bold border border-red-100">
                {error}
              </div>
            )}

            <AnimatePresence>
              {generatedImage && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  <div className="relative rounded-2xl overflow-hidden border-4 border-stone-100 shadow-inner">
                    <img src={generatedImage} alt="Generated Poster" className="w-full h-auto" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
                       <a 
                        href={generatedImage} 
                        download={`poster-${activePoster}.png`}
                        className="bg-white text-black px-6 py-3 rounded-full font-bold flex items-center gap-2"
                       >
                         <Download size={20} />
                         تحميل الصورة
                       </a>
                    </div>
                  </div>
                  <p className="text-xs text-center text-stone-400">الصورة مولدة بواسطة الذكاء الاصطناعي بناءً على وصف التصميم</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="bg-blue-50 rounded-3xl p-8 border border-blue-100">
            <h4 className="text-blue-900 font-black mb-4 flex items-center gap-2">
              <Star className="text-blue-600" size={20} />
              نصائح للطباعة
            </h4>
            <ul className="space-y-3 text-blue-800 text-sm font-medium">
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5" />
                استخدم ورق A4 بوزن 180 جرام أو أكثر للحصول على أفضل نتيجة.
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5" />
                تأكد من ضبط إعدادات الطابعة على "أعلى جودة".
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5" />
                يمكنك استخدام الصور المولدة لمشاركتها في وسائل التواصل الاجتماعي.
              </li>
            </ul>
          </div>
        </div>
      </main>

      <footer className="max-w-7xl mx-auto p-8 text-center text-stone-400 text-sm font-medium">
        <p>© 2026 متوسطة الشراع الأولى - جميع الحقوق محفوظة</p>
      </footer>
    </div>
  );
}
