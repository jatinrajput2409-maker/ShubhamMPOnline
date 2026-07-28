import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPlus, FaMinus, FaCircleQuestion } from 'react-icons/fa6';

const DEFAULT_FAQS = [
  {
    q: "How do I apply for any service?",
    a: "Simply browse through our services, select the service you need, and click the 'Apply via WhatsApp' button. You will be redirected to our WhatsApp helpdesk with a pre-filled inquiry. Send your documents and we handle the form submission!"
  },
  {
    q: "Do I need to visit your physical center?",
    a: "No! Most of our services (like PAN card, Domicile, Income Certificate, GST, and Scholarship forms) are completed 100% online through WhatsApp document submission."
  },
  {
    q: "How long does a PAN Card take to arrive?",
    a: "You will receive an official e-PAN Card on your WhatsApp / Email within 24 to 48 hours after application. The physical plastic PAN card is dispatched to your home address via Speed Post within 7 to 10 working days."
  },
  {
    q: "Are your services official and legally valid?",
    a: "Yes! All applications are processed directly through authorized government portals (MP e-District, NSDL/UTIITSL, Sarathi RTO, Higher Education Portal). Every document issued contains a digital signature and QR code."
  },
  {
    q: "What documents are required for MP Domicile (Mool Niwas)?",
    a: "Standard requirements include: Aadhaar Card, Passport Size Photo, Samagra ID, Self-Declaration form, and Electricity Bill/Ration Card."
  }
];

const FAQSection = ({ faqs = [] }) => {
  const displayFaqs = faqs.length > 0 ? faqs : DEFAULT_FAQS;
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-5 bg-card-hover border-top border-bottom">
      <div className="container">
        <div className="text-center max-w-xl mx-auto mb-5">
          <span className="badge bg-warning-soft text-warning px-3 py-2 rounded-pill fw-bold mb-2">GOT QUESTIONS?</span>
          <h2 className="display-6 fw-extrabold">Frequently Asked Questions</h2>
          <p className="text-muted fs-5">Everything you need to know about document processing & WhatsApp help.</p>
        </div>

        <div className="max-w-3xl mx-auto" style={{ maxWidth: '800px' }}>
          <div className="d-flex flex-column gap-3">
            {displayFaqs.map((faq, i) => (
              <div key={i} className="glass-card overflow-hidden border">
                <button
                  className="w-100 p-4 text-start bg-transparent border-0 d-flex justify-content-between align-items-center cursor-pointer"
                  onClick={() => toggleFaq(i)}
                  aria-expanded={openIndex === i}
                >
                  <span className="fw-bold fs-5 text-dark-mode-white d-flex align-items-center gap-3">
                    <FaCircleQuestion className="text-primary fs-4 flex-shrink-0" />
                    {faq.q || faq.question}
                  </span>
                  <span className="btn btn-sm btn-outline-custom rounded-circle p-2 flex-shrink-0 ms-2">
                    {openIndex === i ? <FaMinus /> : <FaPlus />}
                  </span>
                </button>

                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="px-4 pb-4 border-top pt-3"
                    >
                      <p className="text-muted mb-0 leading-relaxed ps-5">
                        {faq.a || faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
