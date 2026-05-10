import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check } from 'lucide-react';
import { COLORS } from '../constants/colors';
import { useApp } from '../context/AppContext';
import NumberPad from './NumberPad';

interface AddTransactionSheetProps {
  isOpen: boolean;
  onClose: () => void;
  customerId: string;
  customerName: string;
  type: 'udhaar' | 'payment';
  onSave: (amount: number, note: string) => void;
}

export default function AddTransactionSheet({ 
  isOpen, 
  onClose, 
  customerName, 
  type, 
  onSave 
}: AddTransactionSheetProps) {
  const { t } = useApp();
  const [amount, setAmount] = useState('0');
  const [note, setNote] = useState('');

  useEffect(() => {
    if (isOpen) {
      setAmount('0');
      setNote('');
    }
  }, [isOpen]);

  const handleNumPress = (val: string) => {
    setAmount(prev => {
      if (prev === '0' && val !== '.') return val;
      if (val === '.' && prev.includes('.')) return prev;
      if (prev.length >= 10) return prev;
      return prev + val;
    });
  };

  const handleClear = () => {
    setAmount(prev => prev.length > 1 ? prev.slice(0, -1) : '0');
  };

  const handleSave = () => {
    const numAmount = parseFloat(amount);
    if (numAmount > 0) {
      onSave(numAmount, note);
      onClose();
    }
  };

  const isPositive = type === 'udhaar';

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-[100]"
          />
          <motion.div 
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 bg-white z-[101] rounded-t-[24px] overflow-hidden"
          >
            {/* Drag Handle */}
            <div className="flex justify-center py-2">
              <div className="w-10 h-1 bg-gray-200 rounded-full" />
            </div>

            <div className="px-6 pb-6">
              <div className="text-center mb-6">
                <div 
                  className="text-xs font-black uppercase tracking-widest mb-1"
                  style={{ color: isPositive ? COLORS.udhaar : COLORS.mila }}
                >
                  {isPositive ? t.diyaSub : t.milaSub}
                </div>
                <div className="text-2xl font-bold text-gray-800">
                  {customerName}
                </div>
              </div>

              <div className="flex items-center justify-center mb-8 bg-gray-50/50 py-6 rounded-3xl border border-gray-100 shadow-inner">
                <span className="text-4xl font-black italic" style={{ color: isPositive ? COLORS.udhaar : COLORS.mila }}>₹</span>
                <span className="text-6xl font-black italic tracking-tighter ml-1" style={{ color: isPositive ? COLORS.udhaar : COLORS.mila }}>{amount}</span>
              </div>

              <div className="mb-6">
                <input 
                  type="text"
                  placeholder={t.notePlaceholder}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="w-full text-lg border-b-2 border-gray-100 py-3 focus:border-orange-500 outline-none transition-colors"
                />
              </div>
            </div>

            <NumberPad onPress={handleNumPress} onClear={handleClear} />

            <div className="p-6 bg-white">
              <button 
                onClick={handleSave}
                disabled={parseFloat(amount) === 0}
                className="w-full h-18 rounded-[24px] text-white font-black italic text-xl uppercase tracking-widest flex items-center justify-center gap-3 transition-all active:scale-95 disabled:opacity-30 shadow-xl"
                style={{ backgroundColor: isPositive ? COLORS.udhaar : COLORS.mila }}
              >
                {t.saveTransaction} <Check size={28} />
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
