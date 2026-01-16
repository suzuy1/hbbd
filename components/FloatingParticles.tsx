import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

const FloatingParticles: React.FC = () => {
  const MotionDiv = motion.div as any;
  
  // Helper for random numbers
  const random = (min: number, max: number) => Math.random() * (max - min) + min;

  // Memoize configuration to prevent jumps on re-renders
  const flares = useMemo(() => Array.from({ length: 4 }).map((_, i) => ({
    id: i,
    width: random(400, 800),
    height: random(400, 800),
    x: random(-200, window.innerWidth - 200),
    y: random(-200, window.innerHeight - 200),
    color: i % 2 === 0 ? 'bg-rose-200' : 'bg-amber-100',
    duration: random(15, 25)
  })), []);

  const particles = useMemo(() => Array.from({ length: 20 }).map((_, i) => ({
    id: i,
    x: random(0, window.innerWidth),
    y: random(0, window.innerHeight),
    size: random(2, 6),
    duration: random(8, 15),
    delay: random(0, 5)
  })), []);

  const petals = useMemo(() => Array.from({ length: 12 }).map((_, i) => ({
    id: i,
    startX: random(0, window.innerWidth),
    size: random(10, 20),
    duration: random(10, 18),
    delay: random(0, 12),
    rotation: random(0, 360)
  })), []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      
      {/* 1. Large Light Flares (Background Ambiance) */}
      {flares.map((flare) => (
        <MotionDiv
          key={`flare-${flare.id}`}
          className={`absolute rounded-full blur-[100px] opacity-40 ${flare.color}`}
          initial={{ 
            x: flare.x, 
            y: flare.y, 
            scale: 0.8 
          }}
          animate={{
            x: [flare.x, flare.x + random(-100, 100), flare.x],
            y: [flare.y, flare.y + random(-100, 100), flare.y],
            scale: [0.8, 1.1, 0.8],
          }}
          transition={{
            duration: flare.duration,
            repeat: Infinity,
            repeatType: "mirror",
            ease: "easeInOut",
          }}
          style={{
            width: flare.width,
            height: flare.height,
          }}
        />
      ))}

      {/* 2. Bokeh/Dust Particles */}
      {particles.map((particle) => (
        <MotionDiv
          key={`particle-${particle.id}`}
          className="absolute rounded-full bg-rose-400/20"
          initial={{
            x: particle.x,
            y: particle.y,
            opacity: 0,
          }}
          animate={{
            y: [particle.y, particle.y - random(100, 200)],
            x: [particle.x, particle.x + random(-30, 30)],
            opacity: [0, 0.5, 0],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: "easeInOut",
          }}
          style={{
            width: particle.size,
            height: particle.size,
          }}
        />
      ))}

      {/* 3. Falling Petals */}
      {petals.map((petal) => (
        <MotionDiv
          key={`petal-${petal.id}`}
          className="absolute bg-rose-300/40 rounded-tl-[100%] rounded-br-[100%]"
          initial={{
            top: -50,
            left: petal.startX,
            rotate: petal.rotation,
            opacity: 0,
          }}
          animate={{
            top: ['0%', '110%'],
            left: [
              petal.startX, 
              petal.startX + random(-100, 100), 
              petal.startX + random(-50, 50), 
              petal.startX + random(-150, 150)
            ], 
            rotate: [petal.rotation, petal.rotation + 360],
            opacity: [0, 0.8, 0.8, 0],
          }}
          transition={{
            duration: petal.duration,
            repeat: Infinity,
            delay: petal.delay,
            ease: "linear",
          }}
          style={{
            width: petal.size,
            height: petal.size,
          }}
        />
      ))}

      {/* 4. Texture/Gradient Overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-stone-50/10 to-stone-100/30 mix-blend-overlay" />
    </div>
  );
};

export default FloatingParticles;