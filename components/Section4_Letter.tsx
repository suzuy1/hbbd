import React from 'react';
import { motion } from 'framer-motion';
import { SectionProps } from '../types';
import { Scroll, Heart } from 'lucide-react';

const Letter: React.FC<SectionProps> = ({ onNext }) => {
  const MotionDiv = motion.div as any;

  return (
    <div className="flex flex-col items-center justify-center min-h-full px-4 py-10 overflow-y-auto">
      <MotionDiv
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative bg-paper paper-texture max-w-lg w-full p-8 md:p-12 shadow-lg rotate-1 text-stone-800"
      >
         {/* Decorative Corner */}
         <div className="absolute top-0 right-0 border-t-[40px] border-r-[40px] border-t-stone-100 border-r-stone-200 shadow-sm"></div>

        <div className="flex justify-center mb-6 text-rose-400">
          <Scroll size={32} strokeWidth={1.5} />
        </div>

        <div className="font-serif leading-loose text-lg md:text-xl space-y-4">
          <p>
            <span className="font-bold text-2xl font-script block mb-2">Ibu sayang,</span>
          </p>
          <p>
            Di hari spesial ini, anakmu ingin menuliskan sedikit rasa yang mungkin tak tersampaikan oleh lisan.
          </p>
          <p>
            Asyraff sadar, tak ada kado di dunia ini yang mampu membalas setiap tetes keringat dan air matamu. Web sederhana ini kubuat dengan tangan sendiri, menyusun setiap kode dengan ingatan tentang kasih sayangmu.
          </p>
          <p>
            Terima kasih telah menjadi rumah tempatku pulang, dan pelita saat duniaku gelap.
          </p>
          <p className="text-right mt-8 font-script text-2xl">
            - Dari Anakmu
          </p>
        </div>
        
        <div className="mt-8 flex justify-center">
            <button 
                onClick={onNext}
                className="group flex items-center gap-2 px-6 py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 rounded-full transition-all duration-300 font-sans text-sm border border-rose-200"
            >
                <Heart size={16} className="group-hover:fill-current" />
                Buka Ucapan
            </button>
        </div>
      </MotionDiv>
    </div>
  );
};

export default Letter;