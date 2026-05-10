export interface Customer {
  id: string;
  name: string;
  phone: string;
  openingBalance: number;
  createdAt: string;
}

export interface Transaction {
  id: string;
  customerId: string;
  type: 'udhaar' | 'payment';
  amount: number;
  note: string;
  createdAt: string;
}

const KEYS = {
  CUSTOMERS: 'khatape_customers',
  TRANSACTIONS: 'khatape_transactions',
  SHOP_NAME: 'khatape_shop_name',
  OWNER_NAME: 'khatape_owner_name',
  LANGUAGE: 'khatape_language',
  ONBOARDED: 'khatape_onboarded',
};

export const storage = {
  getCustomers: (): Customer[] => {
    const data = localStorage.getItem(KEYS.CUSTOMERS);
    return data ? JSON.parse(data) : [];
  },
  saveCustomers: (customers: Customer[]) => {
    localStorage.setItem(KEYS.CUSTOMERS, JSON.stringify(customers));
  },
  addCustomer: (customer: Customer) => {
    const customers = storage.getCustomers();
    storage.saveCustomers([...customers, customer]);
  },
  deleteCustomer: (id: string) => {
    const customers = storage.getCustomers().filter(c => c.id !== id);
    storage.saveCustomers(customers);
    const transactions = storage.getTransactions().filter(t => t.customerId !== id);
    localStorage.setItem(KEYS.TRANSACTIONS, JSON.stringify(transactions));
  },
  getTransactions: (): Transaction[] => {
    const data = localStorage.getItem(KEYS.TRANSACTIONS);
    return data ? JSON.parse(data) : [];
  },
  getTransactionsByCustomer: (customerId: string): Transaction[] => {
    return storage.getTransactions()
      .filter(t => t.customerId === customerId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  },
  addTransaction: (transaction: Transaction) => {
    const transactions = storage.getTransactions();
    localStorage.setItem(KEYS.TRANSACTIONS, JSON.stringify([...transactions, transaction]));
  },
  getCustomerBalance: (customerId: string): number => {
    const customer = storage.getCustomers().find(c => c.id === customerId);
    if (!customer) return 0;
    
    const transactions = storage.getTransactions().filter(t => t.customerId === customerId);
    const udhaarTotal = transactions
      .filter(t => t.type === 'udhaar')
      .reduce((sum, t) => sum + t.amount, 0);
    const paymentTotal = transactions
      .filter(t => t.type === 'payment')
      .reduce((sum, t) => sum + t.amount, 0);
      
    return (customer.openingBalance || 0) + udhaarTotal - paymentTotal;
  },
  getTotalUdhaar: (): number => {
    const customers = storage.getCustomers();
    return customers.reduce((sum, c) => {
      const bal = storage.getCustomerBalance(c.id);
      return sum + (bal > 0 ? bal : 0);
    }, 0);
  },
  getAajMila: (): number => {
    const today = new Date().toDateString();
    return storage.getTransactions()
      .filter(t => t.type === 'payment' && new Date(t.createdAt).toDateString() === today)
      .reduce((sum, t) => sum + t.amount, 0);
  },
  getShopInfo: () => ({
    shopName: localStorage.getItem(KEYS.SHOP_NAME) || '',
    ownerName: localStorage.getItem(KEYS.OWNER_NAME) || '',
    language: (localStorage.getItem(KEYS.LANGUAGE) || 'hi') as 'hi' | 'mr' | 'en',
  }),
  saveShopInfo: (info: { shopName: string; ownerName: string; language: string }) => {
    localStorage.setItem(KEYS.SHOP_NAME, info.shopName);
    localStorage.setItem(KEYS.OWNER_NAME, info.ownerName);
    localStorage.setItem(KEYS.LANGUAGE, info.language);
  },
  isOnboarded: (): boolean => localStorage.getItem(KEYS.ONBOARDED) === 'true',
  setOnboarded: () => localStorage.setItem(KEYS.ONBOARDED, 'true'),
  clearAll: () => localStorage.clear(),
};
