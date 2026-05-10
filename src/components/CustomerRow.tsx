import React from 'react';
import { COLORS } from '../constants/colors';
import { getInitial, formatAmount, formatDate } from '../utils/helpers';
import { Customer, storage } from '../storage/storage';
import { useApp } from '../context/AppContext';

interface CustomerRowProps {
  customer: Customer;
  onClick: () => void;
}

export default function CustomerRow({ customer, onClick }: CustomerRowProps) {
  const { t } = useApp();
  const balance = storage.getCustomerBalance(customer.id);
  const isPositive = balance > 0;
  const isZero = balance === 0;

  return (
    <div 
      onClick={onClick}
      className="flex items-center px-4 h-[76px] active:bg-orange-50 border-b border-gray-50 last:border-b-0 cursor-pointer transition-colors"
    >
      <div 
        className="w-12 h-12 rounded-2xl flex items-center justify-center text-white text-xl font-bold italic"
        style={{ backgroundColor: COLORS.primary }}
      >
        {getInitial(customer.name)}
      </div>
      
      <div className="flex-1 ml-4 overflow-hidden">
        <div className="text-lg font-bold truncate leading-tight" style={{ color: COLORS.textPrimary }}>
          {customer.name}
        </div>
        <div className="text-xs font-semibold text-gray-300 mt-0.5">
          {formatDate(customer.createdAt, t.language)}
        </div>
      </div>
      
      <div className="text-right ml-2">
        <div 
          className="text-xl font-black italic tracking-tight"
          style={{ 
            color: isPositive ? COLORS.udhaar : isZero ? COLORS.textLight : COLORS.mila 
          }}
        >
          {isZero ? '₹0' : formatAmount(Math.abs(balance))}
        </div>
        <div 
          className="text-[10px] font-black uppercase tracking-tighter"
          style={{ color: isPositive ? COLORS.udhaar : isZero ? COLORS.textLight : COLORS.mila }}
        >
          {isPositive ? t.owes : isZero ? t.hisaabSaaf : t.got}
        </div>
      </div>
    </div>
  );
}
