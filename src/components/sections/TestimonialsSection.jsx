import React from 'react';
import { motion } from 'framer-motion';
import { FaStar, FaQuoteLeft } from 'react-icons/fa6';

const DEFAULT_TESTIMONIALS = [
  {
    id: 1,
    clientName: "Rahul Sharma",
    clientTitle: "Business Owner, Bhopal",
    comment: "Super fast PAN Card correction service! I sent my documents on WhatsApp and got my corrected e-PAN in just 2 days. Saved me from visiting government offices.",
    rating: 5
  },
  {
    id: 2,
    clientName: "Pooja Verma",
    clientTitle: "College Student, Indore",
    comment: "Applied for MP Medhavi Scholarship form through them. Operator double checked all marksheets and bank passbook details. Received scholarship credit smoothly!",
    rating: 5
  },
  {
    id: 3,
    clientName: "Vikram Singh",
    clientTitle: "Transport Manager, Gwalior",
    comment: "Got my Driving License slot booked & RTO forms filled without any hassle. Very polite operators and 100% genuine guidance.",
    rating: 5
  }
];

const TestimonialsSection = ({ testimonials = [] }) => {
  const displayList = testimonials.length > 0 ? testimonials : DEFAULT_TESTIMONIALS;

  return (
    <section className="py-5">
      <div className="container">
        <div className="text-center max-w-xl mx-auto mb-5">
          <span className="badge bg-primary-soft text-primary px-3 py-2 rounded-pill fw-bold mb-2">CLIENT REVIEWS</span>
          <h2 className="display-6 fw-extrabold">What Our Customers Say</h2>
          <p className="text-muted fs-5">Real feedback from thousands of satisfied citizens across Madhya Pradesh.</p>
        </div>

        <div className="row g-4">
          {displayList.map((t, i) => (
            <div key={t.id || i} className="col-lg-4 col-md-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="h-100"
              >
                <div className="glass-card p-4 h-100 d-flex flex-column justify-content-between border shadow-sm">
                  <div>
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <div className="d-flex text-warning gap-1">
                        {Array.from({ length: t.rating || 5 }).map((_, r) => (
                          <FaStar key={r} />
                        ))}
                      </div>
                      <FaQuoteLeft className="text-primary opacity-25 fs-3" />
                    </div>
                    <p className="text-muted fst-italic mb-4 leading-relaxed">"{t.comment}"</p>
                  </div>

                  <div className="pt-3 border-top d-flex align-items-center gap-3">
                    <div className="gradient-bg text-white rounded-circle d-flex align-items-center justify-content-center fw-bold fs-5" style={{ width: '44px', height: '44px' }}>
                      {t.clientName ? t.clientName.charAt(0) : 'C'}
                    </div>
                    <div>
                      <h6 className="fw-bold mb-0 text-dark-mode-white">{t.clientName}</h6>
                      <span className="text-muted small">{t.clientTitle || 'Verified Citizen'}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
