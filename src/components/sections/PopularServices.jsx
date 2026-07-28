import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaWhatsapp, FaClock, FaCheck, FaArrowRight, FaStar } from 'react-icons/fa6';
import { openWhatsApp } from '../../utils/whatsapp';

const DEFAULT_POPULAR_SERVICES = [
  {
    id: 1,
    title: "New PAN Card / Correction",
    slug: "pan-card-service",
    categoryName: "PAN Card",
    shortDescription: "Instant physical & e-PAN Card application within 24 hours. Correction of Name, DOB, Photo & Father Name.",
    processingTime: "24-48 Hours",
    rating: "4.9",
    popular: true
  },
  {
    id: 2,
    title: "MP Domicile & Income Certificate",
    slug: "mp-domicile-income-certificate",
    categoryName: "MP Online",
    shortDescription: "Official MP e-District Mool Niwas & Aay Praman Patra application with digital signature.",
    processingTime: "3-5 Working Days",
    rating: "5.0",
    popular: true
  },
  {
    id: 3,
    title: "RTO Driving License Apply",
    slug: "rto-driving-license",
    categoryName: "RTO Services",
    shortDescription: "Learner & Permanent Driving License form fill, slot booking, RC renewal & address change.",
    processingTime: "Same Day Form Fill",
    rating: "4.8",
    popular: true
  },
  {
    id: 4,
    title: "Scholarship Form (Medhavi / Post-Matric)",
    slug: "scholarship-form-fill",
    categoryName: "Education & Scholarship",
    shortDescription: "Complete online application submission for MP Higher Education & Tribal Affairs scholarships.",
    processingTime: "Instant Online Submit",
    rating: "4.9",
    popular: true
  },
  {
    id: 5,
    title: "GST Registration & Filing",
    slug: "gst-registration-filing",
    categoryName: "Business Registration",
    shortDescription: "New GSTIN allotment for Proprietorship, Partnership & Companies + Monthly GSTR 1 & 3B return filing.",
    processingTime: "2-3 Days Allotment",
    rating: "5.0",
    popular: true
  },
  {
    id: 6,
    title: "AEPS Cash Withdrawal & Money Transfer",
    slug: "aeps-cash-withdrawal-money-transfer",
    categoryName: "Banking & AEPS",
    shortDescription: "Biometric Aadhaar cash withdrawal, mini-statement, balance check & instant IMPS bank transfer.",
    processingTime: "Instant Realtime",
    rating: "4.9",
    popular: true
  }
];

const PopularServices = ({ services = [] }) => {
  const displayServices = services.length > 0 ? services.slice(0, 6) : DEFAULT_POPULAR_SERVICES;

  return (
    <section className="py-5 bg-card-hover border-top border-bottom">
      <div className="container">
        <div className="d-flex flex-column flex-md-row align-items-md-end justify-content-between mb-5">
          <div>
            <span className="badge bg-success-soft text-success px-3 py-2 rounded-pill fw-bold mb-2">TOP REQUESTED</span>
            <h2 className="display-6 fw-extrabold mb-1">Most Popular Digital Services</h2>
            <p className="text-muted fs-5 mb-0">High-demand services processed with 100% success rate.</p>
          </div>
          <Link to="/services" className="btn btn-outline-custom mt-3 mt-md-0 d-inline-flex align-items-center gap-2">
            <span>View All Services</span>
            <FaArrowRight />
          </Link>
        </div>

        <div className="row g-4">
          {displayServices.map((service, index) => (
            <div key={service.id || index} className="col-xxl-3 col-xl-4 col-md-6">
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ duration: 0.3, delay: index * 0.06 }}
                className="h-100"
              >
                <div className="glass-card p-4 h-100 d-flex flex-column justify-content-between position-relative border shadow-sm">
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <span className="badge bg-primary-soft text-primary px-3 py-1.5 rounded-pill fw-bold">
                      {service.categoryName || 'Government'}
                    </span>
                    <div className="d-flex align-items-center gap-1 text-warning small fw-bold">
                      <FaStar />
                      <span>{service.rating || '4.9'}</span>
                    </div>
                  </div>

                  <div>
                    <h5 className="fw-bold mb-2">
                      <Link to={`/service/${service.slug}`} className="text-decoration-none text-dark-mode-white hover-primary">
                        {service.title}
                      </Link>
                    </h5>
                    <p className="text-muted small mb-3 leading-relaxed">
                      {service.shortDescription || service.description}
                    </p>
                  </div>

                  <div className="pt-3 border-top mt-auto">
                    <div className="d-flex align-items-center justify-content-between mb-3 text-muted small">
                      <div className="d-flex align-items-center gap-1">
                        <FaClock className="text-primary" />
                        <span>{service.processingTime || 'Fast Processing'}</span>
                      </div>
                      <div className="d-flex align-items-center gap-1 text-success">
                        <FaCheck />
                        <span>Guaranteed Done</span>
                      </div>
                    </div>

                    <div className="d-grid gap-2">
                      <button
                        onClick={() => openWhatsApp(service.title)}
                        className="btn btn-whatsapp-custom w-100 justify-content-center py-2.5"
                      >
                        <FaWhatsapp className="fs-5" />
                        <span>Apply via WhatsApp</span>
                      </button>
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

export default PopularServices;
