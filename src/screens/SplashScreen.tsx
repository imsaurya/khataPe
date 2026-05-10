import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { BookOpen } from 'lucide-react';
import { COLORS } from '../constants/colors';
import { storage } from '../storage/storage';

interface SplashScreenProps {
  onFinish: () => void;
}

export default function SplashScreen({ onFinish }: SplashScreenProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 2000);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center p-6" style={{ backgroundColor: COLORS.background }}>
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
        className="flex flex-col items-center"
      >
        <div 
          className="w-28 h-28 rounded-[38px] flex items-center justify-center mb-8 shadow-2xl rotate-12"
          style={{ backgroundColor: COLORS.primary }}
        >
          <BookOpen size={64} color="white" strokeWidth={2.5} />
        </div>
        <h1 
          className="text-6xl font-black italic tracking-tighter mb-2"
          style={{ color: COLORS.primary }}
        >
          खाता<span className="text-gray-800">Pe</span>
        </h1>
        <div className="flex items-center gap-2">
          <div className="h-[2px] w-8 bg-orange-100" />
          <p className="text-gray-400 text-sm font-bold uppercase tracking-widest">Digital Udhaar Book</p>
          <div className="h-[2px] w-8 bg-orange-100" />
        </div>
      </motion.div>
      
      <div className="absolute bottom-12 flex flex-col items-center">
        <p className="text-[10px] font-black text-gray-300 uppercase tracking-[0.2em] mb-4">Made In India</p>
        <div className="flex gap-1.5">
          {[0, 1, 2].map(i => (
            <motion.div 
              key={i}
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.2 }}
              className="w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: COLORS.primary }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
