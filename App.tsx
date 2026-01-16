import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AppSection } from './types';
import FloatingParticles from './components/FloatingParticles';
import Countdown from './components/Section1_Countdown';
import Intro from './components/Section2_Intro';
import Polaroid from './components/Section3_Polaroid';
import Letter from './components/Section4_Letter';
import Wish from './components/Section5_Wish';
import Closing from './components/Section6_Closing';
import { Volume2, VolumeX } from 'lucide-react';

const App: React.FC = () => {
  const [currentSection, setCurrentSection] = useState<AppSection>(AppSection.COUNTDOWN);
  const [isMuted, setIsMuted] = useState(true);
  const MotionDiv = motion.div as any;

  // Simple step transition handler
  const nextSection = (next: AppSection) => {
    setCurrentSection(next);
  };

  // Render logic based on state
  const renderSection = () => {
    switch (currentSection) {
      case AppSection.COUNTDOWN:
        return <Countdown onNext={() => nextSection(AppSection.INTRO)} />;
      case AppSection.INTRO:
        return <Intro onNext={() => nextSection(AppSection.POLAROID)} />;
      case AppSection.POLAROID:
        return <Polaroid onNext={() => nextSection(AppSection.LETTER)} />;
      case AppSection.LETTER:
        return <Letter onNext={() => nextSection(AppSection.WISH)} />;
      case AppSection.WISH:
        return <Wish onNext={() => nextSection(AppSection.CLOSING)} />;
      case AppSection.CLOSING:
        return <Closing />;
      default:
        return null;
    }
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-stone-50 text-stone-800 font-sans selection:bg-rose-200">
      
      {/* Ambient Background */}
      {currentSection !== AppSection.CLOSING && <FloatingParticles />}

      {/* Main Content Area with Transitions */}
      <AnimatePresence mode="wait">
        <MotionDiv
          key={currentSection}
          initial={{ opacity: 0, filter: 'blur(10px)' }}
          animate={{ opacity: 1, filter: 'blur(0px)' }}
          exit={{ opacity: 0, filter: 'blur(10px)' }}
          transition={{ duration: 0.8 }}
          className="w-full h-full absolute inset-0 z-10"
        >
          {renderSection()}
        </MotionDiv>
      </AnimatePresence>

      {/* Music Toggle (Visual Only for this task as no audio file provided) */}
      <div className="absolute top-4 right-4 z-50">
        <button 
          onClick={() => setIsMuted(!isMuted)}
          className="p-2 rounded-full bg-white/50 backdrop-blur-sm hover:bg-white/80 transition-colors shadow-sm"
          title="Toggle Background Music"
        >
          {isMuted ? <VolumeX size={20} className="text-stone-400" /> : <Volume2 size={20} className="text-rose-500" />}
        </button>
      </div>

    </div>
  );
};

export default App;