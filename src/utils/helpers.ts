import { COLORS } from '../constants/colors';

export const formatAmount = (num: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(num);
};

export const formatDate = (isoString: string, lang: string = 'hi'): string => {
  const date = new Date(isoString);
  const now = new Date();
  const yesterday = new Date();
  yesterday.setDate(now.getDate() - 1);

  if (date.toDateString() === now.toDateString()) {
    return lang === 'hi' ? 'आज' : lang === 'en' ? 'Today' : 'आज';
  }
  if (date.toDateString() === yesterday.toDateString()) {
    return lang === 'hi' ? 'कल' : lang === 'en' ? 'Yesterday' : 'उद्या';
  }

  const options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short' };
  return date.toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-IN', options);
};

export const getInitial = (name: string): string => {
  return name ? name.charAt(0).toUpperCase() : '?';
};

export const buildWhatsAppLink = (phone: string, message: string): string => {
  const cleanPhone = phone.replace(/\D/g, '');
  const finalPhone = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;
  return `https://wa.me/${finalPhone}?text=${encodeURIComponent(message)}`;
};
