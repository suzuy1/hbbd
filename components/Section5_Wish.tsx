import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { SectionProps } from '../types';
import { MoonStar } from 'lucide-react';

const Wish: React.FC<SectionProps> = ({ onNext }) => {
  const MotionDiv = motion.div as any;
  const MotionH2 = motion.h2 as any;
  const MotionP = motion.p as any;
  
  useEffect(() => {
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 2,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#fbbf24', '#f43f5e', '#ffffff']
      });
      confetti({
        particleCount: 2,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#fbbf24', '#f43f5e', '#ffffff']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  }, []);

  return (
    <div className="flex flex-col items-center justify-center h-full px-6 text-center z-10" onClick={onNext}>
      
      <MotionDiv
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, type: "spring" }}
        className="mb-8 text-amber-500"
      >
        <MoonStar size={48} strokeWidth={1.5} />
      </MotionDiv>

      <MotionH2 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="font-script text-5xl md:text-7xl text-amber-600 mb-6 drop-shadow-sm"
      >
        Sanah Helwah ya Ummi
      </MotionH2>

      <MotionDiv
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="max-w-2xl font-serif text-lg md:text-2xl text-stone-700 leading-relaxed space-y-6"
      >
        <p>
          Semoga Allah sentiasa melimpahkan rahmat, kesihatan, dan kebahagiaan dalam setiap langkah hidup Ibu.
        </p>
        <p className="font-semibold text-rose-700">
          Terima kasih kerana menjadi cahaya dan doa yang tak pernah padam untuk anak-anakmu.
        </p>
      </MotionDiv>
      
      <MotionP 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4 }}
        className="mt-12 text-sm text-stone-400 font-sans cursor-pointer animate-bounce"
      >
        (Ketuk layar untuk penutup)
      </MotionP>
    </div>
  );
};

export default Wish;