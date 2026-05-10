import React, { useState } from 'react';
import { ArrowLeft, Check } from 'lucide-react';
import { COLORS } from '../constants/colors';
import { useApp } from '../context/AppContext';
import { storage } from '../storage/storage';
import { getInitial } from '../utils/helpers';

interface AddCustomerScreenProps {
  onBack: () => void;
  onSuccess: () => void;
}

export default function AddCustomerScreen({ onBack, onSuccess }: AddCustomerScreenProps) {
  const { t, refreshData } = useApp();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [openingBalance, setOpeningBalance] = useState('');
  const [error, setError] = useState('');

  const handleSave = () => {
    if (name.length < 2) {
      setError(t.language === 'hi' ? 'नाम लिखें' : 'Please enter name');
      return;
    }
    
    if (phone && phone.length !== 10) {
      setError(t.language === 'hi' ? '10 अंक का नंबर' : 'Enter 10 digits');
      return;
    }

    const customer = {
      id: Date.now().toString(),
      name: name.trim(),
      phone: phone.trim(),
      openingBalance: parseFloat(openingBalance) || 0,
      createdAt: new Date().toISOString(),
    };

    storage.addCustomer(customer);
    refreshData();
    onSuccess();
  };

  return (
    <div className="flex flex-col h-full" style={{ backgroundColor: COLORS.background }}>
      <header className="px-6 pt-8 pb-5 text-white flex items-center sticky top-0 z-20 shadow-md" style={{ backgroundColor: COLORS.primary, borderBottomLeftRadius: '24px', borderBottomRightRadius: '24px' }}>
        <button onClick={onBack} className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center active:scale-90 transition-transform">
          <ArrowLeft size={24} />
        </button>
        <h1 className="flex-1 text-center text-xl font-black italic tracking-tighter mx-4 truncate">{t.newCustomer}</h1>
        <div className="w-10" /> {/* Spacer */}
      </header>

      <div className="flex-1 overflow-y-auto px-6 py-4">
        <div className="flex flex-col items-center mb-8">
          <div 
            className="w-20 h-20 rounded-[28px] shadow-sm flex items-center justify-center text-white text-3xl font-black italic"
            style={{ backgroundColor: name ? COLORS.primary : COLORS.disabled }}
          >
            {getInitial(name)}
          </div>
        </div>

        <div className="space-y-5">
          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-2">{t.customerName} *</label>
            <input 
              type="text"
              placeholder={t.customerNamePlaceholder}
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setError('');
              }}
              className="w-full h-14 bg-white border border-gray-100 rounded-2xl px-5 text-lg outline-none focus:border-orange-500 shadow-sm transition-all"
              style={{ borderColor: error && name.length < 2 ? COLORS.danger : '#F0F0F0' }}
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-2">{t.phone}</label>
            <input 
              type="tel"
              maxLength={10}
              placeholder="00000 00000"
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
              className="w-full h-14 bg-white border border-gray-100 rounded-2xl px-5 text-lg outline-none focus:border-orange-500 shadow-sm transition-all"
            />
            <p className="text-[10px] text-gray-300 font-bold px-2">{t.phoneSub}</p>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-2">{t.openingBalance}</label>
            <div className="relative">
              <span className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300 font-black italic text-xl">₹</span>
              <input 
                type="number"
                placeholder="0"
                value={openingBalance}
                onChange={(e) => setOpeningBalance(e.target.value)}
                className="w-full h-14 bg-white border border-gray-100 rounded-2xl pl-10 pr-5 text-lg outline-none focus:border-orange-500 shadow-sm transition-all"
              />
            </div>
            <p className="text-[10px] text-gray-300 font-bold px-2">{t.openingBalanceSub}</p>
          </div>

          {error && <p className="text-red-500 text-[10px] font-black uppercase tracking-wider px-2">{error}</p>}
        </div>
      </div>

      <div className="p-6 bg-white border-t border-gray-50 rounded-t-3xl shadow-2xl">
        <button 
          onClick={handleSave}
          disabled={name.length < 2}
          className="w-full h-15 rounded-2xl text-white font-black italic text-lg uppercase tracking-wider flex items-center justify-center gap-3 transition-all active:scale-95 shadow-xl disabled:bg-gray-200 disabled:shadow-none"
          style={{ backgroundColor: name.length < 2 ? COLORS.disabled : COLORS.primary }}
        >
          {t.saveCustomer} <Check size={24} />
        </button>
      </div>
    </div>
  );
}
