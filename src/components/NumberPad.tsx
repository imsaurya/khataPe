import React from 'react';
import { COLORS } from '../constants/colors';
import { Delete } from 'lucide-react';

interface NumberPadProps {
  onPress: (val: string) => void;
  onClear: () => void;
}

export default function NumberPad({ onPress, onClear }: NumberPadProps) {
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', 'DEL'];

  const handlePress = (key: string) => {
    if (key === 'DEL') {
      onClear();
    } else {
      onPress(key);
    }
  };

  return (
    <div className="grid grid-cols-3 gap-3 bg-white px-6">
      {keys.map((key) => (
        <button
          key={key}
          onClick={() => handlePress(key)}
          className="h-14 flex items-center justify-center bg-gray-50/50 rounded-2xl active:bg-orange-100 text-2xl font-black italic transition-all active:scale-90"
        >
          {key === 'DEL' ? <Delete size={28} color={COLORS.danger} /> : key}
        </button>
      ))}
    </div>
  );
}
