import React, { useState, useEffect } from 'react';
import { FaWhatsapp, FaPhone, FaArrowUp } from 'react-icons/fa6';
import { openWhatsApp } from '../../utils/whatsapp';
import { DEFAULT_PHONE_NUMBER } from '../../utils/constants';

export const FloatingWidgets = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="floating-widget-container">
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="floating-btn scroll-top"
          aria-label="Scroll to top"
          title="Scroll to top"
        >
          <FaArrowUp />
        </button>
      )}

      <a
        href={`tel:${DEFAULT_PHONE_NUMBER}`}
        className="floating-btn call d-lg-none"
        aria-label="Call Us"
        title="Call Us Now"
      >
        <FaPhone />
      </a>

      <button
        onClick={() => openWhatsApp('General Inquiry')}
        className="floating-btn whatsapp"
        aria-label="Contact via WhatsApp"
        title="Chat on WhatsApp"
      >
        <FaWhatsapp />
      </button>
    </div>
  );
};

export default FloatingWidgets;
