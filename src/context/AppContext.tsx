import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Customer, storage } from '../storage/storage';
import { STRINGS, Language } from '../constants/strings';

interface AppContextType {
  customers: Customer[];
  language: Language;
  shopName: string;
  ownerName: string;
  refreshData: () => void;
  setLanguage: (lang: Language) => void;
  updateShopInfo: (info: { shopName: string; ownerName: string; language: Language }) => void;
  t: any;
  isOnboarded: boolean;
  completeOnboarding: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [shopInfo, setShopInfo] = useState(storage.getShopInfo());
  const [isOnboarded, setIsOnboarded] = useState(storage.isOnboarded());

  const refreshData = () => {
    setCustomers(storage.getCustomers());
    setShopInfo(storage.getShopInfo());
    setIsOnboarded(storage.isOnboarded());
  };

  useEffect(() => {
    refreshData();
  }, []);

  const t = STRINGS[shopInfo.language as Language] || STRINGS.hi;

  const setLanguage = (lang: Language) => {
    const info = { ...shopInfo, language: lang };
    storage.saveShopInfo(info);
    setShopInfo(info);
  };

  const updateShopInfo = (info: { shopName: string; ownerName: string; language: Language }) => {
    storage.saveShopInfo(info);
    setShopInfo(info);
  };

  const completeOnboarding = () => {
    storage.setOnboarded();
    setIsOnboarded(true);
  };

  return (
    <AppContext.Provider
      value={{
        customers,
        language: shopInfo.language as Language,
        shopName: shopInfo.shopName,
        ownerName: shopInfo.ownerName,
        refreshData,
        setLanguage,
        updateShopInfo,
        t,
        isOnboarded,
        completeOnboarding,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
