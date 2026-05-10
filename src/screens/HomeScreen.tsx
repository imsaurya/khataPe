import React, { useState, useMemo } from 'react';
import { Search, Settings, Plus } from 'lucide-react';
import { COLORS } from '../constants/colors';
import { useApp } from '../context/AppContext';
import { storage } from '../storage/storage';
import SummaryBar from '../components/SummaryBar';
import CustomerRow from '../components/CustomerRow';

interface HomeScreenProps {
  onAddCustomer: () => void;
  onCustomerDetail: (id: string) => void;
  onSettings: () => void;
}

export default function HomeScreen({ onAddCustomer, onCustomerDetail, onSettings }: HomeScreenProps) {
  const { customers, shopName, t } = useApp();
  const [search, setSearch] = useState('');

  const totalUdhaar = storage.getTotalUdhaar();
  const aajMila = storage.getAajMila();

  const filteredCustomers = useMemo(() => {
    return customers
      .filter(c => c.name.toLowerCase().includes(search.toLowerCase()))
      .sort((a, b) => storage.getCustomerBalance(b.id) - storage.getCustomerBalance(a.id));
  }, [customers, search]);

  return (
    <div className="flex flex-col h-full relative" style={{ backgroundColor: COLORS.background }}>
      {/* Header */}
      <div className="px-6 pt-6 pb-6 text-white shadow-xl relative" style={{ backgroundColor: COLORS.primary, borderBottomLeftRadius: '40px', borderBottomRightRadius: '40px' }}>
        <div className="flex justify-between items-start">
          <div className="flex flex-col">
            <h1 className="text-4xl font-black italic tracking-tighter leading-none mb-1">
              खाता<span className="text-gray-900">Pe</span>
            </h1>
            <div className="flex items-center gap-2 bg-black/5 self-start px-3 py-1 rounded-full border border-white/10">
              <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              <p className="text-[10px] opacity-90 font-black uppercase tracking-widest">{shopName}</p>
            </div>
          </div>
          <button 
            onClick={onSettings} 
            className="w-11 h-11 rounded-2xl bg-white/20 flex items-center justify-center active:scale-90 transition-all border border-white/10"
          >
            <Settings size={22} />
          </button>
        </div>
      </div>

      <div className="-mt-6">
        <SummaryBar totalUdhaar={totalUdhaar} aajMila={aajMila} />
      </div>

      <div className="px-5 my-2">
        <div className="relative flex items-center bg-white rounded-2xl px-5 h-14 shadow-sm border border-gray-100">
          <Search size={22} className="text-gray-400 mr-3" />
          <input 
            type="text"
            placeholder={t.searchPlaceholder}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 bg-transparent border-none outline-none text-lg placeholder:text-gray-300"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-1 pb-24">
        <div className="px-4 py-3 flex justify-between items-center text-[10px] font-bold text-gray-400 uppercase tracking-widest">
          <span>{t.language === 'hi' ? 'ग्राहक लिस्ट' : 'CUSTOMER LIST'}</span>
          <span>{filteredCustomers.length} {t.language === 'en' ? 'Total' : 'कुल'}</span>
        </div>
        <div className="bg-white rounded-t-3xl shadow-sm border-t border-gray-50 pt-2 min-h-full">
          {filteredCustomers.length > 0 ? (
            filteredCustomers.map(customer => (
              <CustomerRow 
                key={customer.id} 
                customer={customer} 
                onClick={() => onCustomerDetail(customer.id)} 
              />
            ))
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center px-12">
              <div className="w-20 h-20 rounded-full bg-gray-50 flex items-center justify-center mb-4">
                <Plus size={40} className="text-gray-200" />
              </div>
              <h3 className="text-xl font-bold text-gray-400 mb-2">{t.noCustomers}</h3>
              <p className="text-gray-300 text-sm">{t.noCustomersSub}</p>
            </div>
          )}
        </div>
      </div>

      {/* FAB */}
      <div className="absolute bottom-8 right-6 z-50">
        <button 
          onClick={onAddCustomer}
          className="h-14 px-6 rounded-2xl text-white shadow-lg flex items-center justify-center gap-2 active:scale-90 transition-all"
          style={{ backgroundColor: COLORS.primary }}
        >
          <Plus size={24} strokeWidth={3} />
          <span className="font-black uppercase tracking-wider text-[11px]">{t.newCustomer}</span>
        </button>
      </div>
    </div>
  );
}
