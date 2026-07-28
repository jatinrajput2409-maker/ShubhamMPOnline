import React from 'react';
import { motion } from 'framer-motion';
import { FaWhatsapp, FaPhone } from 'react-icons/fa6';
import { openWhatsApp } from '../../utils/whatsapp';
import { DEFAULT_PHONE_NUMBER } from '../../utils/constants';

const CTASection = () => {
  return (
    <section className="py-5">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="gradient-bg text-white rounded-5 p-4 p-md-5 position-relative overflow-hidden shadow-lg text-center"
        >
          <div className="max-w-2xl mx-auto position-relative z-1">
            <span className="badge bg-white text-primary rounded-pill px-3 py-2 fw-bold mb-3">
              ⚡ INSTANT WHATSAPP DESK
            </span>
            <h2 className="display-5 fw-extrabold text-white mb-3">
              Need Help With Any Government Form or Digital Work?
            </h2>
            <p className="lead text-white-50 mb-4 fs-5">
              Connect directly with our senior digital operators on WhatsApp right now. No waiting in queue, no form filling stress!
            </p>

            <div className="d-flex flex-wrap justify-content-center gap-3">
              <button
                onClick={() => openWhatsApp('Urgent Service Inquiry')}
                className="btn btn-light text-success fw-bold btn-lg px-5 py-3 rounded-pill shadow-lg d-inline-flex align-items-center gap-2"
              >
                <FaWhatsapp className="fs-3" />
                <span>Chat on WhatsApp Now</span>
              </button>

              <a
                href={`tel:${DEFAULT_PHONE_NUMBER}`}
                className="btn btn-outline-light btn-lg px-4 py-3 rounded-pill d-inline-flex align-items-center gap-2 fw-semibold"
              >
                <FaPhone />
                <span>Call Us Directly</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
