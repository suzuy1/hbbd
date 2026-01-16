import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { SectionProps } from '../types';

const Countdown: React.FC<SectionProps> = ({ onNext }) => {
  const [count, setCount] = useState(5);
  const MotionDiv = motion.div as any;

  useEffect(() => {
    if (count > 0) {
      const timer = setTimeout(() => setCount(count - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      const nextTimer = setTimeout(onNext, 500); // Brief pause at 0
      return () => clearTimeout(nextTimer);
    }
  }, [count, onNext]);

  return (
    <div className="flex flex-col items-center justify-center h-full">
      <MotionDiv
        key={count}
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1.5, opacity: 1 }}
        exit={{ scale: 2, opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="relative"
      >
        <div className="text-8xl md:text-9xl font-serif font-bold text-stone-800">
          {count > 0 ? count : "❤️"}
        </div>
      </MotionDiv>
      <p className="mt-8 text-stone-500 font-sans tracking-widest text-sm uppercase">
        Memulai Perjalanan...
      </p>
    </div>
  );
};

export default Countdown;