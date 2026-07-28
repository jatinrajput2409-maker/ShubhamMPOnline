import React from 'react';
import { motion } from 'framer-motion';
import { FaShieldHalved, FaBolt, FaUserCheck, FaHeadset, FaFileSignature, FaScaleBalanced } from 'react-icons/fa6';

const FEATURES = [
  {
    icon: <FaBolt className="text-warning fs-2" />,
    title: "Lighting-Fast Turnaround",
    description: "Form fill-up, document submission, and e-verification completed within guaranteed timelines."
  },
  {
    icon: <FaShieldHalved className="text-primary fs-2" />,
    title: "100% Authorized & Secure",
    description: "Official portal style assistance protecting your personal credentials and document confidentiality."
  },
  {
    icon: <FaUserCheck className="text-success fs-2" />,
    title: "Zero Technical Friction",
    description: "Forget complicated government portals. Just send required docs on WhatsApp and we handle everything."
  },
  {
    icon: <FaHeadset className="text-info fs-2" />,
    title: "Dedicated WhatsApp Helpdesk",
    description: "Real human support to answer status tracking queries, document rules, and correction guidance."
  },
  {
    icon: <FaFileSignature className="text-danger fs-2" />,
    title: "Error-Free Application Fill",
    description: "Avoid form rejections. Our trained digital operators verify every details before final submission."
  },
  {
    icon: <FaScaleBalanced className="text-primary fs-2" />,
    title: "Fair & Transparent Pricing",
    description: "Clear fee structure with no hidden charges. Genuine MP Online official fee + minimal service charge."
  }
];

const WhyChooseUs = () => {
  return (
    <section className="py-5">
      <div className="container">
        <div className="text-center max-w-xl mx-auto mb-5">
          <span className="badge bg-primary-soft text-primary px-3 py-2 rounded-pill fw-bold mb-2">WHY CHOOSE US</span>
          <h2 className="display-6 fw-extrabold">The Smartest Way to Get Digital Services</h2>
          <p className="text-muted fs-5">Designed to save your time, prevent long queues, and ensure guaranteed approval.</p>
        </div>

        <div className="row g-4">
          {FEATURES.map((f, i) => (
            <div key={i} className="col-lg-4 col-md-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <div className="glass-card p-4 h-100 border shadow-sm">
                  <div className="p-3 rounded-4 bg-card-hover d-inline-block mb-3">
                    {f.icon}
                  </div>
                  <h5 className="fw-bold mb-2">{f.title}</h5>
                  <p className="text-muted small mb-0 leading-relaxed">{f.description}</p>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
