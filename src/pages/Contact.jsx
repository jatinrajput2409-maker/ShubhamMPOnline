import React, { useState } from 'react';
import SEO from '../components/common/SEO';
import { motion } from 'framer-motion';
import { FaWhatsapp, FaPhone, FaEnvelope, FaLocationDot, FaPaperPlane, FaClock } from 'react-icons/fa6';
import { leadApi } from '../services/api';
import { openWhatsApp } from '../utils/whatsapp';
import { useNotification } from '../context/NotificationContext';
import { DEFAULT_ADDRESS, DEFAULT_PHONE_NUMBER, DEFAULT_EMAIL, DEFAULT_HOURS, GOOGLE_MAPS_EMBED } from '../utils/constants';

const Contact = () => {
  const { showToast } = useNotification();
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    serviceName: 'General Inquiry',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phone) {
      showToast('Please provide your name and phone number', 'error');
      return;
    }

    setSubmitting(true);

    leadApi.submitContact(formData)
      .then(() => {
        showToast('Your message has been submitted! Our operator will contact you shortly.', 'success');
        // Automatically launch WhatsApp with their message context
        openWhatsApp(`Name: ${formData.fullName}\nService: ${formData.serviceName}\nMessage: ${formData.message}`);
        setFormData({ fullName: '', phone: '', email: '', serviceName: 'General Inquiry', message: '' });
      })
      .catch(err => {
        showToast('Direct contact logged. Redirecting to WhatsApp...', 'info');
        openWhatsApp(`Name: ${formData.fullName}\nService: ${formData.serviceName}\nMessage: ${formData.message}`);
      })
      .finally(() => setSubmitting(false));
  };

  return (
    <>
      <SEO
        title="Contact Us - Digital Service Center"
        description="Contact Digital Service Center via phone, email, contact form, or direct WhatsApp. Visit our physical center in Bhopal."
      />

      <section className="py-5 bg-card-hover border-bottom">
        <div className="container py-3 text-center max-w-2xl mx-auto">
          <span className="badge bg-primary-soft text-primary px-3 py-2 rounded-pill fw-bold mb-2">GET IN TOUCH</span>
          <h1 className="display-5 fw-extrabold mb-3">We're Here to Help You</h1>
          <p className="text-muted fs-5">Have a question or need service guidance? Contact us via form or instant WhatsApp.</p>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <div className="row g-5">
            {/* Contact Form */}
            <div className="col-lg-7">
              <div className="glass-card p-4 p-md-5 border shadow-sm">
                <h3 className="fw-bold mb-2">Send Us a Direct Message</h3>
                <p className="text-muted small mb-4">Fill out the details below and we will automatically open a formatted WhatsApp inquiry for you!</p>

                <form onSubmit={handleSubmit} className="d-flex flex-column gap-3">
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label fw-semibold small">Full Name *</label>
                      <input
                        type="text"
                        className="form-control glass-input p-3"
                        placeholder="e.g. Rahul Sharma"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold small">Phone Number (WhatsApp) *</label>
                      <input
                        type="tel"
                        className="form-control glass-input p-3"
                        placeholder="e.g. 9876543210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label fw-semibold small">Email Address (Optional)</label>
                      <input
                        type="email"
                        className="form-control glass-input p-3"
                        placeholder="name@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold small">Service Interested In</label>
                      <select
                        className="form-select glass-input p-3"
                        value={formData.serviceName}
                        onChange={(e) => setFormData({ ...formData, serviceName: e.target.value })}
                      >
                        <option value="General Inquiry">General Inquiry</option>
                        <option value="PAN Card Service">PAN Card (New / Correction)</option>
                        <option value="MP Domicile & Income">MP Domicile & Income Cert</option>
                        <option value="RTO Driving License">RTO Driving License</option>
                        <option value="Scholarship Form">Scholarship Form</option>
                        <option value="GST & Business License">GST & Business License</option>
                        <option value="Banking & AEPS">Banking & Cash Out</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="form-label fw-semibold small">Message / Requirements</label>
                    <textarea
                      rows="4"
                      className="form-control glass-input p-3"
                      placeholder="Briefly describe what service or correction you require..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn btn-whatsapp-custom py-3 fs-5 justify-content-center shadow mt-2"
                  >
                    <FaWhatsapp className="fs-4" />
                    <span>{submitting ? 'Submitting...' : 'Send Message via WhatsApp'}</span>
                  </button>
                </form>
              </div>
            </div>

            {/* Direct Contact Cards */}
            <div className="col-lg-5">
              <div className="d-flex flex-column gap-4">
                <div className="glass-card p-4 border shadow-sm">
                  <div className="d-flex align-items-center gap-3 mb-3">
                    <div className="p-3 bg-success-soft text-success rounded-4 fs-3">
                      <FaWhatsapp />
                    </div>
                    <div>
                      <h5 className="fw-bold mb-0">Instant WhatsApp Helpdesk</h5>
                      <span className="text-muted small">Fastest Response (2 mins)</span>
                    </div>
                  </div>
                  <p className="text-muted small mb-3">Connect directly with our senior operator for real-time document advice.</p>
                  <button
                    onClick={() => openWhatsApp('Direct Contact Page Inquiry')}
                    className="btn btn-whatsapp-custom w-100 py-2.5 justify-content-center"
                  >
                    <FaWhatsapp className="fs-5" /> Start Chat
                  </button>
                </div>

                <div className="glass-card p-4 border shadow-sm">
                  <div className="d-flex align-items-center gap-3 mb-3">
                    <div className="p-3 bg-primary-soft text-primary rounded-4 fs-3">
                      <FaPhone />
                    </div>
                    <div>
                      <h5 className="fw-bold mb-0">Phone & Helpline</h5>
                      <span className="text-muted small">Call Mon - Sat (9 AM - 8 PM)</span>
                    </div>
                  </div>
                  <a href={`tel:${DEFAULT_PHONE_NUMBER}`} className="fw-bold fs-5 text-primary text-decoration-none d-block mb-1">
                    {DEFAULT_PHONE_NUMBER}
                  </a>
                  <span className="text-muted small">Email: {DEFAULT_EMAIL}</span>
                </div>

                <div className="glass-card p-4 border shadow-sm">
                  <div className="d-flex align-items-start gap-3">
                    <div className="p-3 bg-warning-soft text-warning rounded-4 fs-3">
                      <FaLocationDot />
                    </div>
                    <div>
                      <h5 className="fw-bold mb-1">Center Location</h5>
                      <p className="text-muted small mb-2">{DEFAULT_ADDRESS}</p>
                      <span className="badge bg-card-hover text-dark-mode-white border p-2 fw-medium">
                        <FaClock className="me-1 text-warning" /> {DEFAULT_HOURS}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Map Embed */}
          <div className="mt-5 glass-card overflow-hidden p-2 rounded-4 border">
            <iframe
              title="Center Map"
              src={GOOGLE_MAPS_EMBED}
              width="100%"
              height="360"
              style={{ border: 0, borderRadius: '16px' }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
