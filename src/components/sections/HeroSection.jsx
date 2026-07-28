import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaWhatsapp, FaShieldHalved, FaBolt, FaUserGroup, FaArrowRight, FaBullhorn, FaCalendarDays } from 'react-icons/fa6';
import { openWhatsApp } from '../../utils/whatsapp';
import { vacancyApi } from '../../services/api';
import { Link } from 'react-router-dom';

const DEFAULT_VACANCIES = [
  { id: 1, title: "MP Police Constable Recruitment 2026", department: "MP Police", totalPosts: "7,500 Posts", lastDate: "15 Aug 2026", icon: "👮" },
  { id: 2, title: "MP Patwari & Revenue Inspector Form", department: "Revenue Dept MP", totalPosts: "3,200 Posts", lastDate: "20 Aug 2026", icon: "📜" },
  { id: 3, title: "SSC CGL Online Form Fill 2026", department: "Staff Selection Comm.", totalPosts: "14,000 Posts", lastDate: "28 Aug 2026", icon: "💼" },
  { id: 4, title: "MP Middle School Teacher TET Form", department: "MP Education Dept", totalPosts: "8,400 Posts", lastDate: "05 Sep 2026", icon: "🎓" },
  { id: 5, title: "Railway RRB ALP & Technician Form", department: "Indian Railways", totalPosts: "18,000 Posts", lastDate: "12 Sep 2026", icon: "🚆" },
  { id: 6, title: "MP PSC State Service Exam 2026", department: "MPPSC Office", totalPosts: "450 Posts", lastDate: "25 Sep 2026", icon: "🏛️" },
];

const HeroSection = () => {
  const [vacancies, setVacancies] = useState(DEFAULT_VACANCIES);

  useEffect(() => {
    vacancyApi.getAll()
      .then(res => {
        if (res.data && res.data.length > 0) setVacancies(res.data);
      })
      .catch(() => console.log('Using default vacancies fallback'));
  }, []);

  return (
    <section className="position-relative py-4 py-lg-5 overflow-hidden">
      {/* Decorative background glow circles */}
      <div
        className="position-absolute top-0 start-50 translate-middle-x rounded-circle pointer-events-none opacity-20 blur-3xl"
        style={{
          width: '550px',
          height: '550px',
          background: 'radial-gradient(circle, #2563EB 0%, rgba(59, 130, 246, 0) 70%)',
          zIndex: 0
        }}
      ></div>

      <div className="container position-relative" style={{ zIndex: 1 }}>
        <div className="row align-items-center g-4 g-lg-5">
          <div className="col-lg-7">
            {/* Top Pill Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="d-inline-flex align-items-center gap-2 px-3 py-1.5 rounded-pill badge-primary-soft mb-3"
            >
              <span className="badge bg-primary rounded-pill px-2 py-1" style={{ fontSize: '0.65rem' }}>MP ONLINE AUTHORIZED PORTAL</span>
              <span className="fw-semibold text-muted" style={{ fontSize: '0.82rem' }}>Fastest Digital & Govt Assistance Desk</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="fw-extrabold mb-3 lh-tight"
              style={{ fontSize: 'clamp(2.1rem, 4vw, 2.85rem)' }}
            >
              Get Your <span className="gradient-text">Government Jobs & Digital</span> Forms Filled Instantly!
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="text-muted mb-4"
              style={{ fontSize: '1.08rem', maxWidth: '650px', lineHeight: '1.6' }}
            >
              Latest Government Job Vacancies, PAN Card, Domicile, RTO, Scholarships & Utility Bills. Direct 1-click WhatsApp application — no login needed!
            </motion.p>

            {/* CTA Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="d-flex flex-wrap align-items-center gap-3 mb-4"
            >
              <button
                onClick={() => openWhatsApp('General Service Inquiry')}
                className="btn btn-whatsapp-custom py-2.5 px-4 shadow-md fs-6"
              >
                <FaWhatsapp className="fs-5" />
                <span>Apply via WhatsApp</span>
              </button>

              <Link
                to="/services"
                className="btn btn-outline-custom py-2.5 px-4 d-inline-flex align-items-center gap-2 fs-6"
              >
                <span>Browse 100+ Services</span>
                <FaArrowRight />
              </Link>
            </motion.div>

            {/* Feature Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.4 }}
              className="d-flex flex-wrap gap-4 pt-3 border-top text-muted small fw-semibold"
            >
              <div className="d-flex align-items-center gap-2">
                <FaBolt className="text-warning fs-5" />
                <span>Instant Form Submission</span>
              </div>
              <div className="d-flex align-items-center gap-2">
                <FaShieldHalved className="text-success fs-5" />
                <span>100% Verified & Error-Free</span>
              </div>
              <div className="d-flex align-items-center gap-2">
                <FaUserGroup className="text-primary fs-5" />
                <span>15,000+ Happy Citizens</span>
              </div>
            </motion.div>
          </div>

          {/* Right Animated Card Banner - Job Vacancies & Alerts */}
          <div className="col-lg-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="position-relative"
            >
              <div className="glass-card p-4 border position-relative overflow-hidden shadow-md" style={{ borderRadius: '18px' }}>
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <div className="badge bg-danger text-white px-3 py-1 rounded-pill fw-bold d-flex align-items-center gap-1.5" style={{ fontSize: '0.72rem', letterSpacing: '0.4px' }}>
                    <FaBullhorn /> NEW VACANCIES & ALERTS
                  </div>
                  <span className="text-muted small fw-semibold" style={{ fontSize: '0.78rem' }}>Live Desk</span>
                </div>

                <h5 className="fw-bold mb-1 fs-5">Latest Job Forms & Bharti</h5>
                <p className="text-muted small mb-3" style={{ fontSize: '0.84rem' }}>Scroll down 👇 to view all vacancies & tap to apply via WhatsApp:</p>

                <div className="d-flex flex-column gap-2 mb-3.5 vacancies-scroll-container" style={{ maxHeight: '260px' }}>
                  {vacancies.map((v) => (
                    <div
                      key={v.id}
                      onClick={() => openWhatsApp(`Job Application Inquiry for: ${v.title}`)}
                      className="d-flex align-items-center justify-content-between p-2.5 rounded-3 bg-card-hover cursor-pointer border border-hover transition-all"
                      style={{ cursor: 'pointer' }}
                    >
                      <div className="d-flex align-items-center gap-3">
                        <span className="fs-3">{v.icon || "📢"}</span>
                        <div>
                          <h6 className="fw-bold mb-0 text-dark-mode-white leading-tight" style={{ fontSize: '0.9rem' }}>{v.title}</h6>
                          <div className="d-flex align-items-center gap-2 text-muted small mt-1" style={{ fontSize: '0.76rem' }}>
                            <span className="badge bg-primary-soft text-primary rounded-pill px-2 py-0.5">{v.totalPosts || 'Active'}</span>
                            <span>•</span>
                            <span className="d-flex align-items-center gap-1">
                              <FaCalendarDays className="text-warning" /> Last Date: {v.lastDate}
                            </span>
                          </div>
                        </div>
                      </div>
                      <span className="btn-whatsapp-icon flex-shrink-0 ms-2" style={{ width: '34px', height: '34px' }} title="Form Bharwayen">
                        <FaWhatsapp className="fs-6" />
                      </span>
                    </div>
                  ))}
                </div>

                <div className="text-center pt-2 border-top">
                  <span
                    className="text-primary fw-semibold small cursor-pointer d-inline-flex align-items-center gap-1 mt-1"
                    onClick={() => openWhatsApp('Ask about any Government Job Form')}
                    style={{ fontSize: '0.82rem' }}
                  >
                    Need form filling for another Vacancy? Click Here &rarr;
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
