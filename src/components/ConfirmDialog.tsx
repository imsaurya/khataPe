import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertCircle } from 'lucide-react';
import { COLORS } from '../constants/colors';
import { useApp } from '../context/AppContext';

interface ConfirmDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title?: string;
  body: string;
}

export default function ConfirmDialog({ isOpen, onClose, onConfirm, title, body }: ConfirmDialogProps) {
  const { t } = useApp();

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center px-6">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60"
          />
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative bg-white w-full max-w-sm rounded-[16px] p-8 text-center shadow-2xl"
          >
            <AlertCircle size={48} color={COLORS.danger} className="mx-auto mb-4" />
            
            <h3 className="text-xl font-bold mb-2">{title || t.deleteConfirmTitle}</h3>
            <p className="text-gray-500 mb-8 leading-relaxed">{body}</p>
            
            <div className="flex gap-4">
              <button 
                onClick={onClose}
                className="flex-1 h-14 border border-gray-200 rounded-lg text-gray-500 font-bold active:bg-gray-50"
              >
                {t.cancel}
              </button>
              <button 
                onClick={() => {
                  onConfirm();
                  onClose();
                }}
                className="flex-1 h-14 bg-red-600 text-white rounded-lg font-bold active:bg-red-700"
                style={{ backgroundColor: COLORS.danger }}
              >
                {t.confirmDelete}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
