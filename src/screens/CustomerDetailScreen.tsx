import React, { useState, useMemo } from 'react';
import { ArrowLeft, MoreVertical, Send, Trash2 } from 'lucide-react';
import { COLORS } from '../constants/colors';
import { useApp } from '../context/AppContext';
import { storage } from '../storage/storage';
import { formatDate, formatAmount, buildWhatsAppLink } from '../utils/helpers';
import BalanceCard from '../components/BalanceCard';
import AddTransactionSheet from '../components/AddTransactionSheet';
import ConfirmDialog from '../components/ConfirmDialog';

interface CustomerDetailScreenProps {
  customerId: string;
  onBack: () => void;
}

export default function CustomerDetailScreen({ customerId, onBack }: CustomerDetailScreenProps) {
  const { t, shopName, refreshData } = useApp();
  const [showOptions, setShowOptions] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [activeSheet, setActiveSheet] = useState<'udhaar' | 'payment' | null>(null);

  const customer = useMemo(() => {
    return storage.getCustomers().find(c => c.id === customerId);
  }, [customerId]);

  const transactions = storage.getTransactionsByCustomer(customerId);
  const balance = storage.getCustomerBalance(customerId);

  if (!customer) return null;

  const handleSaveTransaction = (amount: number, note: string) => {
    storage.addTransaction({
      id: Date.now().toString(),
      customerId,
      type: activeSheet as 'udhaar' | 'payment',
      amount,
      note,
      createdAt: new Date().toISOString(),
    });
    refreshData();
    setActiveSheet(null);
  };

  const handleDelete = () => {
    storage.deleteCustomer(customerId);
    refreshData();
    onBack();
  };

  const shareReminder = () => {
    if (!customer.phone) return;
    const msg = t.whatsappMessage(customer.name, balance, shopName);
    const link = buildWhatsAppLink(customer.phone, msg);
    window.open(link, '_blank');
  };

  return (
    <div className="flex flex-col h-full relative" style={{ backgroundColor: COLORS.background }}>
      <header className="px-6 pt-8 pb-5 text-white flex items-center sticky top-0 z-20 shadow-md" style={{ backgroundColor: COLORS.primary, borderBottomLeftRadius: '24px', borderBottomRightRadius: '24px' }}>
        <button onClick={onBack} className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center active:scale-90 transition-transform">
          <ArrowLeft size={24} />
        </button>
        <h1 className="flex-1 text-center text-xl font-black italic tracking-tighter mx-4 truncate">{customer.name}</h1>
        <div className="relative">
          <button onClick={() => setShowOptions(!showOptions)} className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center active:scale-90 transition-transform">
            <MoreVertical size={24} />
          </button>
          {showOptions && (
            <div className="absolute right-0 top-12 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden w-48 text-gray-700 z-50">
              <button 
                onClick={() => {
                  setShowOptions(false);
                  setShowDeleteConfirm(true);
                }}
                className="w-full flex items-center gap-3 p-4 hover:bg-red-50 text-red-600 font-bold text-sm transition-colors"
              >
                <Trash2 size={18} /> {t.deleteCustomer}
              </button>
            </div>
          )}
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-4 pb-32 pt-2">
        <BalanceCard balance={balance} />

        <div className="grid grid-cols-2 gap-4 mb-10">
          <button 
            onClick={() => setActiveSheet('udhaar')}
            className="flex flex-col items-center justify-center p-5 rounded-[24px] shadow-sm active:scale-95 transition-all h-28 border border-red-50"
            style={{ backgroundColor: COLORS.udhaarLight }}
          >
            <span className="text-2xl font-black italic mb-1" style={{ color: COLORS.udhaar }}>{t.diya}</span>
            <span className="font-bold tracking-tight" style={{ color: COLORS.udhaar, fontSize: '13px' }}>{t.diyaSub}</span>
          </button>
          <button 
            onClick={() => setActiveSheet('payment')}
            className="flex flex-col items-center justify-center p-5 rounded-[24px] shadow-sm active:scale-95 transition-all h-28 border border-green-50"
            style={{ backgroundColor: COLORS.milaLight }}
          >
            <span className="text-2xl font-black italic mb-1" style={{ color: COLORS.mila }}>{t.mila}</span>
            <span className="font-bold tracking-tight" style={{ color: COLORS.mila, fontSize: '13px' }}>{t.milaSub}</span>
          </button>
        </div>

        <div className="mb-6">
          <div className="flex items-center justify-between px-2 mb-3">
            <h3 className="text-gray-500 font-bold" style={{ fontSize: '13px', lineHeight: '18px' }}>{t.ledgerHistory}</h3>
            <span className="text-[10px] text-gray-300 font-bold">{transactions.length} Entries</span>
          </div>
          
          <div className="bg-white rounded-3xl shadow-sm border border-gray-50 overflow-hidden">
            {transactions.map((tr, idx) => (
              <div 
                key={tr.id} 
                className="flex items-center justify-between p-4 border-b border-gray-50 last:border-b-0 active:bg-gray-50 transition-colors"
              >
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-gray-700 leading-tight">
                    {formatDate(tr.createdAt, t.language)}
                  </span>
                  {tr.note && <span className="text-[11px] text-gray-300 font-medium italic mt-0.5">"{tr.note}"</span>}
                </div>
                <div className="text-right">
                  <div 
                    className="text-lg font-black italic"
                    style={{ color: tr.type === 'udhaar' ? COLORS.udhaar : COLORS.mila }}
                  >
                    {tr.type === 'udhaar' ? '↑' : '↓'} {formatAmount(tr.amount)}
                  </div>
                  <div className="text-[9px] font-black uppercase tracking-tighter opacity-60" style={{ color: tr.type === 'udhaar' ? COLORS.udhaar : COLORS.mila }}>
                    {tr.type === 'udhaar' ? t.diyaSub : t.milaSub}
                  </div>
                </div>
              </div>
            ))}
            {transactions.length === 0 && (
              <div className="p-12 text-center text-gray-300 italic font-medium">{t.language === 'en' ? 'No history yet' : 'कोई लेन-देन नहीं'}</div>
            )}
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-5 bg-white border-t border-gray-50 shadow-2xl rounded-t-3xl z-40">
        {customer.phone ? (
          <button 
            onClick={shareReminder}
            disabled={balance <= 0}
            className="w-full h-15 rounded-2xl text-white font-black italic text-lg uppercase tracking-wider flex items-center justify-center gap-3 active:scale-95 transition-all shadow-xl disabled:bg-gray-200 disabled:shadow-none"
            style={{ backgroundColor: balance > 0 ? COLORS.whatsapp : COLORS.disabled }}
          >
            <Send size={20} /> {t.reminderBtn}
          </button>
        ) : (
          <button 
            className="w-full h-15 border border-dashed border-gray-200 rounded-2xl text-gray-400 font-bold text-sm bg-gray-50/50"
          >
            {t.language === 'hi' ? 'व्हाट्सएप रिमाइंडर के लिए मोबाइल नंबर जोड़ें' : 'Add Mobile for WhatsApp Reminder'}
          </button>
        )}
      </div>

      <AddTransactionSheet 
        isOpen={!!activeSheet}
        onClose={() => setActiveSheet(null)}
        type={activeSheet || 'udhaar'}
        customerId={customerId}
        customerName={customer.name}
        onSave={handleSaveTransaction}
      />

      <ConfirmDialog 
        isOpen={showDeleteConfirm}
        onClose={() => setShowDeleteConfirm(false)}
        onConfirm={handleDelete}
        body={`${customer.name} ${t.deleteConfirmBody}`}
      />
    </div>
  );
}
