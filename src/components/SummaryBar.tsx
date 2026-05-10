import React from 'react';
import { COLORS } from '../constants/colors';
import { formatAmount } from '../utils/helpers';
import { useApp } from '../context/AppContext';

interface SummaryBarProps {
  totalUdhaar: number;
  aajMila: number;
}

export default function SummaryBar({ totalUdhaar, aajMila }: SummaryBarProps) {
  const { t } = useApp();

  return (
    <div className="px-4 py-4 flex gap-3 bg-white" style={{ backgroundColor: COLORS.background }}>
      <div 
        className="flex-1 p-4 rounded-2xl flex flex-col shadow-sm" 
        style={{ backgroundColor: COLORS.udhaarLight }}
      >
        <span className="text-[10px] font-bold uppercase tracking-widest mb-1" style={{ color: COLORS.udhaar }}>{t.totalUdhaar}</span>
        <span className="text-2xl font-bold" style={{ color: COLORS.udhaar }}>
          {formatAmount(totalUdhaar)}
        </span>
      </div>
      <div 
        className="flex-1 p-4 rounded-2xl flex flex-col shadow-sm" 
        style={{ backgroundColor: COLORS.milaLight }}
      >
        <span className="text-[10px] font-bold uppercase tracking-widest mb-1" style={{ color: COLORS.mila }}>{t.aajMila}</span>
        <span className="text-2xl font-bold" style={{ color: COLORS.mila }}>
          {formatAmount(aajMila)}
        </span>
      </div>
    </div>
  );
}
