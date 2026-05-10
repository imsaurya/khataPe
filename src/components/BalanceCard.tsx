import React from 'react';
import { COLORS } from '../constants/colors';
import { formatAmount } from '../utils/helpers';
import { useApp } from '../context/AppContext';

interface BalanceCardProps {
  balance: number;
}

export default function BalanceCard({ balance }: BalanceCardProps) {
  const { t } = useApp();
  const isPositive = balance > 0;
  const isZero = balance === 0;

  return (
    <div 
      className="bg-white rounded-[24px] p-8 shadow-sm border border-gray-50 flex flex-col items-center my-6"
    >
      <span className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">{t.bakiUdhaar}</span>
      <div className="flex items-baseline mb-3">
        <span className="text-2xl font-black italic mr-1" style={{ color: isPositive ? COLORS.udhaar : isZero ? '#BDBDBD' : COLORS.mila }}>₹</span>
        <span 
          className="text-5xl font-black italic tracking-tighter"
          style={{ color: isPositive ? COLORS.udhaar : isZero ? '#BDBDBD' : COLORS.mila }}
        >
          {formatAmount(Math.abs(balance)).replace('₹', '')}
        </span>
      </div>
      <div 
        className="text-[11px] font-black uppercase tracking-wider px-4 py-1.5 rounded-full"
        style={{ 
          backgroundColor: isPositive ? COLORS.udhaarLight : isZero ? '#F5F5F5' : COLORS.milaLight,
          color: isPositive ? COLORS.udhaar : isZero ? '#9E9E9E' : COLORS.mila 
        }}
      >
        {isPositive ? t.pending : isZero ? t.hisaabSaaf : t.advance}
      </div>
    </div>
  );
}
