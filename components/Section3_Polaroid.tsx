import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { SectionProps } from '../types';
import { ArrowRight } from 'lucide-react';

const Polaroid: React.FC<SectionProps> = ({ onNext }) => {
  const MotionDiv = motion.div as any;
  
  // Auto advance option, but let's give them time to look, or tap
  useEffect(() => {
    const timer = setTimeout(onNext, 6000); // 6 seconds to look
    return () => clearTimeout(timer);
  }, [onNext]);

  return (
    <div className="flex flex-col items-center justify-center h-full px-4 relative z-10" onClick={onNext}>
      <MotionDiv
        initial={{ rotate: -10, scale: 0.8, opacity: 0 }}
        animate={{ rotate: -3, scale: 1, opacity: 1 }}
        transition={{ 
          type: "spring",
          stiffness: 100,
          damping: 20,
          delay: 0.3 
        }}
        whileHover={{ scale: 1.05, rotate: 0 }}
        className="bg-white p-4 pb-16 shadow-2xl max-w-sm w-full transform cursor-pointer relative"
      >
        {/* Tape Effect */}
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-32 h-8 bg-stone-200/80 rotate-2 opacity-80 backdrop-blur-sm z-20"></div>

        <div className="bg-stone-200 w-full aspect-[4/5] overflow-hidden grayscale hover:grayscale-0 transition-all duration-700 ease-in-out">
          {/* Placeholder Image for Mom - Using a warm, generic gentle image */}
          <img 
            src="https://picsum.photos/id/64/600/800" 
            alt="Ibunda Tercinta" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute bottom-4 left-0 right-0 text-center">
          <p className="font-script text-3xl text-stone-800">Wanita Terhebatku</p>
        </div>
      </MotionDiv>

      <MotionDiv 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3 }}
        className="mt-8 flex items-center gap-2 text-stone-500 text-sm animate-pulse"
      >
        <span>Lanjut</span> <ArrowRight size={14} />
      </MotionDiv>
    </div>
  );
};

export default Polaroid;