import React, { useState } from 'react';
import { ArrowLeft, ChevronRight, Share2, FileText, Trash2, Heart } from 'lucide-react';
import { COLORS } from '../constants/colors';
import { useApp } from '../context/AppContext';
import { storage } from '../storage/storage';
import { Language } from '../constants/strings';
import ConfirmDialog from '../components/ConfirmDialog';

interface SettingsScreenProps {
  onBack: () => void;
  onLogout: () => void;
}

export default function SettingsScreen({ onBack, onLogout }: SettingsScreenProps) {
  const { t, shopName, language, setLanguage, ownerName, updateShopInfo } = useApp();
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [isEditingShop, setIsEditingShop] = useState(false);
  const [newShopName, setNewShopName] = useState(shopName);

  const handleClearAll = () => {
    storage.clearAll();
    onLogout();
  };

  const handleShopUpdate = () => {
    updateShopInfo({ shopName: newShopName, ownerName, language });
    setIsEditingShop(false);
  };

  const handleWhatsAppBackup = () => {
    const msg = generateBackupText(customers, storage, shopName, t);
    const link = `https://wa.me/?text=${encodeURIComponent(msg)}`;
    window.open(link, '_blank');
  };

  return (
    <div className="flex flex-col h-full" style={{ backgroundColor: COLORS.background }}>
      <header className="px-6 pt-8 pb-5 text-white flex items-center sticky top-0 z-20 shadow-md" style={{ backgroundColor: COLORS.primary, borderBottomLeftRadius: '24px', borderBottomRightRadius: '24px' }}>
        <button onClick={onBack} className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center active:scale-90 transition-transform">
          <ArrowLeft size={24} />
        </button>
        <h1 className="flex-1 text-center text-xl font-black italic tracking-tighter mx-4 truncate">
          खाता<span className="text-gray-900">Pe</span> Settings
        </h1>
        <div className="w-10" />
      </header>

      <div className="flex-1 overflow-y-auto px-1 pt-4">
        {/* Section 1 */}
        <div className="p-4">
          <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.15em] pl-2 mb-3">{t.language === 'en' ? 'SHOP INFO' : 'दुकान की जानकारी'}</h3>
          <div className="bg-white border border-gray-50 rounded-3xl overflow-hidden shadow-sm">
            <div 
              className="p-5 flex items-center justify-between active:bg-orange-50 transition-colors cursor-pointer"
              onClick={() => setIsEditingShop(true)}
            >
              <div>
                <p className="text-[10px] font-bold text-gray-300 uppercase tracking-wider mb-0.5">{t.shopName}</p>
                <p className="text-lg font-black text-gray-700 italic tracking-tight">{shopName}</p>
              </div>
              <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-300">
                <ChevronRight size={18} />
              </div>
            </div>
          </div>
        </div>

        {/* Section 2 */}
        <div className="p-4 pt-0">
          <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.15em] pl-2 mb-3">{t.languageSelect || 'APP LANGUAGE'}</h3>
          <div className="grid grid-cols-3 gap-2 bg-white p-2 rounded-2xl shadow-sm border border-gray-50">
            {(['hi', 'mr', 'en'] as Language[]).map((lang) => (
              <button
                key={lang}
                onClick={() => setLanguage(lang)}
                className={`py-3 rounded-xl font-black italic text-xs tracking-tight transition-all ${language === lang ? 'bg-orange-500 text-white shadow-xl scale-105' : 'text-gray-400 active:bg-gray-50'}`}
              >
                {lang === 'hi' ? 'हिन्दी' : lang === 'mr' ? 'मराठी' : 'English'}
              </button>
            ))}
          </div>
        </div>

        {/* Section 3 */}
        <div className="p-4 pt-0">
          <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.15em] pl-2 mb-3">{t.language === 'en' ? 'DATA & BACKUP' : 'डेटा और बैकअप'}</h3>
          <div className="bg-white border border-gray-50 rounded-3xl overflow-hidden shadow-sm">
            <button 
              onClick={handleWhatsAppBackup}
              className="w-full p-5 flex items-center gap-4 active:bg-gray-50 border-b border-gray-50 text-left transition-colors"
            >
              <div className="w-12 h-12 rounded-2xl bg-green-50 flex items-center justify-center text-green-600">
                <Share2 size={24} />
              </div>
              <div className="flex-1">
                <p className="font-black italic text-gray-700 leading-tight">{t.backup}</p>
                <p className="text-[10px] text-gray-300 font-bold uppercase tracking-tighter">{t.backupSub}</p>
              </div>
              <ChevronRight size={18} className="text-gray-300" />
            </button>
            <button className="w-full p-5 flex items-center gap-4 active:bg-gray-50 text-left transition-colors">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600">
                <FileText size={24} />
              </div>
              <div className="flex-1">
                <p className="font-black italic text-gray-700 leading-tight">{t.exportAll}</p>
                <p className="text-[10px] text-gray-300 font-bold uppercase tracking-tighter">Download PDF Report</p>
              </div>
              <ChevronRight size={18} className="text-gray-300" />
            </button>
          </div>
        </div>

        {/* Section 4 */}
        <div className="p-10 text-center flex flex-col items-center">
          <div className="w-16 h-16 rounded-[24px] bg-orange-100 flex items-center justify-center mb-4 rotate-12">
            <span className="text-2xl font-black text-orange-600 italic">KPe</span>
          </div>
          <p className="text-gray-200 font-black italic tracking-widest text-xs uppercase mb-1">KhataPe Premium v1.0</p>
          <p className="text-gray-300 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest">
            Made with <Heart size={12} className="text-red-400 fill-red-400" /> in Bharat
          </p>
        </div>

        {/* Danger Zone */}
        <div className="p-4 pt-0 mb-8">
          <button 
            onClick={() => setShowClearConfirm(true)}
            className="w-full p-5 flex items-center justify-center gap-3 text-red-600 font-black italic uppercase tracking-widest text-xs active:bg-red-50 rounded-3xl border-2 border-red-50 transition-all active:scale-95 bg-white shadow-sm"
          >
            <Trash2 size={18} /> {t.language === 'hi' ? 'सभी डेटा मिटाएं' : 'Delete All Data'}
          </button>
        </div>
      </div>

      {/* Edit Shop Modal */}
      {isEditingShop && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-black/50" onClick={() => setIsEditingShop(false)} />
          <div className="relative bg-white w-full rounded-2xl p-6 shadow-2xl">
            <h2 className="text-xl font-bold mb-4">{t.shopName}</h2>
            <input 
              type="text"
              value={newShopName}
              onChange={(e) => setNewShopName(e.target.value)}
              className="w-full h-14 border border-gray-200 rounded-xl px-4 text-lg outline-none focus:border-orange-500 mb-6"
            />
            <div className="flex gap-4">
              <button 
                onClick={() => setIsEditingShop(false)}
                className="flex-1 h-12 text-gray-400 font-bold"
              >
                {t.cancel}
              </button>
              <button 
                onClick={handleShopUpdate}
                className="flex-1 h-12 bg-orange-600 text-white rounded-lg font-bold"
                style={{ backgroundColor: COLORS.primary }}
              >
                {t.language === 'hi' ? 'सेव करें' : 'Save'}
              </button>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog 
        isOpen={showClearConfirm}
        onClose={() => setShowClearConfirm(false)}
        onConfirm={handleClearAll}
        title={t.language === 'en' ? 'Are you sure?' : 'क्या आप sure हैं?'}
        body={t.language === 'hi' ? 'सभी ग्राहकों का हिसाब मिट जाएगा।' : 'All information will be deleted forever.'}
      />
    </div>
  );
}
