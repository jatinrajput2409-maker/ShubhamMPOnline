import { APP_NAME, DEFAULT_PHONE_NUMBER, DEFAULT_ADDRESS } from './constants';

export const getOrganizationSchema = () => {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "GovernmentOffice",
    "name": APP_NAME,
    "url": "https://digitalservicecenter.in",
    "logo": "https://digitalservicecenter.in/favicon.svg",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": DEFAULT_PHONE_NUMBER,
      "contactType": "customer service",
      "areaServed": "IN",
      "availableLanguage": ["en", "hi"]
    },
    "address": {
      "@type": "PostalAddress",
      "streetAddress": DEFAULT_ADDRESS,
      "addressLocality": "Bhopal",
      "addressRegion": "MP",
      "postalCode": "462001",
      "addressCountry": "IN"
    }
  });
};

export const getServiceSchema = (service) => {
  if (!service) return null;
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Service",
    "name": service.title,
    "description": service.shortDescription || service.description,
    "provider": {
      "@type": "GovernmentOffice",
      "name": APP_NAME
    },
    "areaServed": {
      "@type": "State",
      "name": "Madhya Pradesh"
    }
  });
};
