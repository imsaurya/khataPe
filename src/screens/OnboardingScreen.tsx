import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Store, Check } from 'lucide-react';
import { COLORS } from '../constants/colors';
import { useApp } from '../context/AppContext';
import { Language } from '../constants/strings';

export default function OnboardingScreen() {
  const { completeOnboarding, updateShopInfo, t } = useApp();
  const [step, setStep] = useState(1);
  const [shopName, setShopName] = useState('');
  const [language, setLang] = useState<Language>('hi');

  const handleNext = () => {
    if (step === 1 && shopName.trim()) {
      setStep(2);
    } else if (step === 2) {
      updateShopInfo({ shopName, ownerName: '', language });
      completeOnboarding();
    }
  };

  return (
    <div className="fixed inset-0 bg-white p-6 flex flex-col">
      <div className="flex-1">
        <AnimatePresence mode="wait">
          {step === 1 ? (
            <motion.div 
              key="step1"
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -20, opacity: 0 }}
              className="mt-12 flex flex-col items-center"
            >
              <Store size={80} color={COLORS.primary} className="mb-8" />
              <h1 className="text-2xl font-bold text-center mb-3">आपकी दुकान का नाम?</h1>
              <p className="text-gray-500 text-center mb-8">सिर्फ एक बार भरें</p>
              
              <input 
                type="text"
                placeholder="दुकान का नाम लिखें"
                value={shopName}
                onChange={(e) => setShopName(e.target.value)}
                className="w-full h-14 border border-gray-200 rounded-xl px-4 text-lg focus:border-orange-500 outline-none"
                style={{ borderColor: shopName ? COLORS.primary : COLORS.border }}
              />
            </motion.div>
          ) : (
            <motion.div 
              key="step2"
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -20, opacity: 0 }}
              className="mt-12"
            >
              <h1 className="text-2xl font-bold text-center mb-2">भाषा चुनें</h1>
              <p className="text-gray-500 text-center mb-8">Choose your language</p>
              
              <div className="space-y-4">
                {(['hi', 'mr', 'en'] as Language[]).map((lang) => (
                  <button
                    key={lang}
                    onClick={() => setLang(lang)}
                    className="w-full h-18 rounded-xl border-2 p-4 flex items-center justify-between text-lg font-bold transition-all"
                    style={{ 
                      borderColor: language === lang ? COLORS.primary : COLORS.border,
                      backgroundColor: language === lang ? '#FFF5EE' : 'white'
                    }}
                  >
                    <span>{lang === 'hi' ? 'हिंदी (Hindi)' : lang === 'mr' ? 'मराठी (Marathi)' : 'English'}</span>
                    {language === lang && <Check size={24} color={COLORS.primary} />}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="pb-8 space-y-8">
        <button 
          onClick={handleNext}
          disabled={step === 1 && !shopName.trim()}
          className="w-full h-16 rounded-xl text-white font-bold text-xl transition-all active:scale-95 disabled:bg-gray-200"
          style={{ backgroundColor: (step === 1 && !shopName.trim()) ? COLORS.disabled : COLORS.primary }}
        >
          {step === 1 ? 'आगे बढ़ें →' : 'शुरू करें — Let\'s Start!'}
        </button>
        
        <div className="flex justify-center gap-2">
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: step === 1 ? COLORS.primary : COLORS.border }} />
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: step === 2 ? COLORS.primary : COLORS.border }} />
        </div>
      </div>
    </div>
  );
}
