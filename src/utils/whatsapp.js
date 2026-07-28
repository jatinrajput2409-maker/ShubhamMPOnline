import { DEFAULT_WHATSAPP_NUMBER } from './constants';

/**
 * Creates a pre-formatted Business WhatsApp URL for a service or custom inquiry
 */
export const createWhatsAppUrl = (serviceTitle = '', customPhone = null) => {
  const phone = (customPhone || DEFAULT_WHATSAPP_NUMBER).replace(/[^0-9]/g, '');
  
  let message = "Hello,\nI want information regarding your Digital Service Center services.";
  if (serviceTitle) {
    message = `Hello,\nI want information regarding the *${serviceTitle}* service.\nPlease guide me with the requirements, processing time, and application process.`;
  }
  
  const encodedText = encodeURIComponent(message);
  return `https://wa.me/${phone}?text=${encodedText}`;
};

/**
 * Open WhatsApp URL in a new tab
 */
export const openWhatsApp = (serviceTitle = '', customPhone = null) => {
  const url = createWhatsAppUrl(serviceTitle, customPhone);
  window.open(url, '_blank', 'noopener,noreferrer');
};
