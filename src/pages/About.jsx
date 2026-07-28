import React from 'react';
import SEO from '../components/common/SEO';
import { motion } from 'framer-motion';
import { FaShieldHalved, FaBullseye, FaEye, FaAward, FaUserGroup, FaWhatsapp } from 'react-icons/fa6';
import { openWhatsApp } from '../utils/whatsapp';
import StatsSection from '../components/sections/StatsSection';

const About = () => {
  return (
    <>
      <SEO
        title="About Us - Digital Service Center MP Online"
        description="Learn about Digital Service Center, your authorized, trusted online digital kiosk for fast government document applications and citizen services in MP."
      />

      <section className="py-5 bg-card-hover border-bottom">
        <div className="container py-4 text-center max-w-2xl mx-auto">
          <span className="badge bg-primary-soft text-primary px-3 py-2 rounded-pill fw-bold mb-3">ABOUT OUR CENTER</span>
          <h1 className="display-4 fw-extrabold mb-3">Empowering Citizens With Seamless Digital Services</h1>
          <p className="lead text-muted fs-5">
            We bridge the gap between complex government portals and everyday citizens through fast, reliable, and hassle-free WhatsApp-based digital assistance.
          </p>
        </div>
      </section>

      {/* Story & Mission Section */}
      <section className="py-5">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <span className="badge bg-success-soft text-success px-3 py-2 rounded-pill fw-bold mb-2">OUR STORY</span>
                <h2 className="display-6 fw-extrabold mb-4">Over 10 Years of Serving Digital MP</h2>
                <p className="text-muted leading-relaxed mb-3">
                  Founded with a vision to eliminate long queues and confusing paperwork at government offices, Digital Service Center has grown into Madhya Pradesh's premier online digital assistance portal.
                </p>
                <p className="text-muted leading-relaxed mb-4">
                  Whether you need a new PAN Card, MP Domicile Certificate, RTO Driving License form, college scholarship submission, or GST registration, our experienced team of digital operators ensures 100% accurate application filling and speedy delivery.
                </p>

                <div className="row g-3 pt-2">
                  <div className="col-6">
                    <div className="glass-card p-3 border text-center">
                      <FaAward className="fs-2 text-warning mb-2" />
                      <h5 className="fw-bold mb-0">100% Certified</h5>
                      <span className="text-muted small">Authorized Portal</span>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="glass-card p-3 border text-center">
                      <FaUserGroup className="fs-2 text-primary mb-2" />
                      <h5 className="fw-bold mb-0">15,000+</h5>
                      <span className="text-muted small">Happy Customers</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="col-lg-6">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="d-flex flex-column gap-4"
              >
                <div className="glass-card p-4 border shadow-sm">
                  <div className="d-flex align-items-start gap-3">
                    <div className="p-3 bg-primary-soft text-primary rounded-4">
                      <FaBullseye className="fs-3" />
                    </div>
                    <div>
                      <h5 className="fw-bold mb-2">Our Mission</h5>
                      <p className="text-muted small mb-0 leading-relaxed">
                        To make every digital and government citizen service accessible within seconds via simple WhatsApp chat, saving time and money for families and business owners alike.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="glass-card p-4 border shadow-sm">
                  <div className="d-flex align-items-start gap-3">
                    <div className="p-3 bg-success-soft text-success rounded-4">
                      <FaEye className="fs-3" />
                    </div>
                    <div>
                      <h5 className="fw-bold mb-2">Our Vision</h5>
                      <p className="text-muted small mb-0 leading-relaxed">
                        To build India's most trusted, zero-friction digital kiosk network where citizens never have to worry about rejected forms or delayed certificates.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="glass-card p-4 border shadow-sm">
                  <div className="d-flex align-items-start gap-3">
                    <div className="p-3 bg-warning-soft text-warning rounded-4">
                      <FaShieldHalved className="fs-3" />
                    </div>
                    <div>
                      <h5 className="fw-bold mb-2">Privacy & Security Commitment</h5>
                      <p className="text-muted small mb-0 leading-relaxed">
                        Your identity documents, photos, and personal information are handled under strict confidentiality protocols and deleted from temporary queues post-submission.
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <StatsSection />

      <section className="py-5 text-center">
        <div className="container max-w-xl mx-auto">
          <h3 className="fw-bold mb-3">Ready to Experience Hassle-Free Assistance?</h3>
          <p className="text-muted mb-4">Connect with our senior digital operator on WhatsApp for instant guidance.</p>
          <button
            onClick={() => openWhatsApp('About Us Inquiry')}
            className="btn btn-whatsapp-custom btn-lg px-5 py-3 shadow"
          >
            <FaWhatsapp className="fs-4" />
            <span>Chat With Us on WhatsApp</span>
          </button>
        </div>
      </section>
    </>
  );
};

export default About;
