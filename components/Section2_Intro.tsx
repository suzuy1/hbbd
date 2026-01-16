import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { SectionProps } from '../types';
import { Sparkles } from 'lucide-react';

const Intro: React.FC<SectionProps> = ({ onNext }) => {
  const MotionDiv = motion.div as any;
  const MotionH1 = motion.h1 as any;
  
  // Auto advance after 4 seconds
  useEffect(() => {
    const timer = setTimeout(onNext, 4500);
    return () => clearTimeout(timer);
  }, [onNext]);

  return (
    <div className="flex flex-col items-center justify-center h-full px-8 text-center">
      <MotionDiv
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="mb-6 text-amber-500"
      >
        <Sparkles size={32} />
      </MotionDiv>

      <MotionH1
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="text-4xl md:text-6xl font-serif text-stone-800 leading-relaxed"
      >
        "Untuk Ibu,<br />
        <span className="text-rose-600 italic font-script text-5xl md:text-7xl block mt-4">
          Cahaya
        </span>
        <span className="text-2xl md:text-3xl font-sans font-light mt-4 block text-stone-600">
          bagi anak-anaknya"
        </span>
      </MotionH1>
    </div>
  );
};

export default Intro;