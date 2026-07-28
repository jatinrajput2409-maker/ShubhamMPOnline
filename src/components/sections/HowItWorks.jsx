import React from 'react';
import { motion } from 'framer-motion';
import { FaWhatsapp, FaMagnifyingGlass, FaPaperclip, FaCircleCheck } from 'react-icons/fa6';
import { openWhatsApp } from '../../utils/whatsapp';

const STEPS = [
  {
    num: "01",
    icon: <FaMagnifyingGlass className="text-primary fs-3" />,
    title: "Browse & Select Service",
    description: "Search or browse through 100+ categories like PAN Card, MP Online, RTO, Scholarships, or Business Licenses."
  },
  {
    num: "02",
    icon: <FaWhatsapp className="text-success fs-3" />,
    title: "Click Apply via WhatsApp",
    description: "Tap the WhatsApp button on any service to automatically open chat with a pre-filled service inquiry."
  },
  {
    num: "03",
    icon: <FaPaperclip className="text-warning fs-3" />,
    title: "Share Documents & Info",
    description: "Send photos of your required documents (Aadhaar, Marksheets, Photo, Signature) safely over WhatsApp."
  },
  {
    num: "04",
    icon: <FaCircleCheck className="text-info fs-3" />,
    title: "Receive Completed Certificate",
    description: "We process your application, submit it to official servers, and deliver the final acknowledgment or certificate."
  }
];

const HowItWorks = () => {
  return (
    <section className="py-5 bg-card-hover border-top border-bottom">
      <div className="container">
        <div className="text-center max-w-xl mx-auto mb-5">
          <span className="badge bg-success-soft text-success px-3 py-2 rounded-pill fw-bold mb-2">SIMPLE 4-STEP PROCESS</span>
          <h2 className="display-6 fw-extrabold">How It Works</h2>
          <p className="text-muted fs-5">Getting your official documents done has never been this effortless.</p>
        </div>

        <div className="row g-4 position-relative">
          {STEPS.map((step, i) => (
            <div key={i} className="col-lg-3 col-md-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <div className="glass-card p-4 h-100 text-center position-relative border">
                  <div className="position-absolute top-0 end-0 m-3 fw-extrabold fs-2 text-primary opacity-25">
                    {step.num}
                  </div>
                  <div className="p-3 rounded-circle bg-card shadow-sm d-inline-flex mb-3">
                    {step.icon}
                  </div>
                  <h5 className="fw-bold mb-2">{step.title}</h5>
                  <p className="text-muted small mb-0 leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            </div>
          ))}
        </div>

        <div className="text-center mt-5">
          <button
            onClick={() => openWhatsApp('Help with Application Process')}
            className="btn btn-whatsapp-custom btn-lg px-5 py-3 shadow"
          >
            <FaWhatsapp className="fs-4" />
            <span>Start Your Application Now</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
