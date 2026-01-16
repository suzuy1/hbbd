import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const Closing: React.FC = () => {
  const MotionDiv = motion.div as any;

  return (
    <div className="flex flex-col items-center justify-center h-full px-6 text-center bg-stone-900 text-stone-50">
      <MotionDiv
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.2 }}
        className="max-w-xl"
      >
        <div className="flex justify-center mb-6">
             <MotionDiv
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
             >
                 <Heart fill="#f43f5e" className="text-rose-500" size={48} />
             </MotionDiv>
        </div>

        <h3 className="font-serif text-2xl md:text-4xl leading-relaxed mb-8">
          "Terima kasih sudah menjadi Ibu yang terbaik untuk anak-anakmu"
        </h3>

        <div className="w-16 h-1 bg-rose-500 mx-auto mb-8 rounded-full"></div>

        <div className="font-sans font-light tracking-wide text-stone-400 text-sm">
          Tertanda, putra pertamamu
        </div>
        <div className="font-script text-4xl mt-4 text-amber-400">
          Muhammad Asyraff
        </div>
      </MotionDiv>

      <footer className="absolute bottom-4 text-[10px] text-stone-600 font-mono">
        Made with love & React
      </footer>
    </div>
  );
};

export default Closing;