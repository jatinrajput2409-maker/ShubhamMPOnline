import React from 'react';
import { FaLocationDot, FaPhone, FaClock, FaEnvelope, FaRoute } from 'react-icons/fa6';
import { DEFAULT_ADDRESS, DEFAULT_PHONE_NUMBER, DEFAULT_EMAIL, DEFAULT_HOURS, GOOGLE_MAPS_EMBED } from '../../utils/constants';

const MapSection = () => {
  return (
    <section className="py-5 bg-card-hover border-top">
      <div className="container">
        <div className="row g-4 align-items-center">
          <div className="col-lg-5">
            <span className="badge bg-primary-soft text-primary px-3 py-2 rounded-pill fw-bold mb-2">VISIT OR CONTACT</span>
            <h2 className="display-6 fw-extrabold mb-3">Our Service Location</h2>
            <p className="text-muted mb-4">
              Feel free to visit our authorized physical outlet or reach out to us via call or WhatsApp.
            </p>

            <div className="d-flex flex-column gap-3 mb-4">
              <div className="glass-card p-3 d-flex align-items-center gap-3">
                <div className="p-3 bg-primary-soft text-primary rounded-3">
                  <FaLocationDot className="fs-4" />
                </div>
                <div>
                  <h6 className="fw-bold mb-0">Center Address</h6>
                  <span className="text-muted small">{DEFAULT_ADDRESS}</span>
                </div>
              </div>

              <div className="glass-card p-3 d-flex align-items-center gap-3">
                <div className="p-3 bg-success-soft text-success rounded-3">
                  <FaPhone className="fs-4" />
                </div>
                <div>
                  <h6 className="fw-bold mb-0">Phone & Helpline</h6>
                  <a href={`tel:${DEFAULT_PHONE_NUMBER}`} className="text-muted small text-decoration-none">{DEFAULT_PHONE_NUMBER}</a>
                </div>
              </div>

              <div className="glass-card p-3 d-flex align-items-center gap-3">
                <div className="p-3 bg-warning-soft text-warning rounded-3">
                  <FaClock className="fs-4" />
                </div>
                <div>
                  <h6 className="fw-bold mb-0">Business Hours</h6>
                  <span className="text-muted small">{DEFAULT_HOURS}</span>
                </div>
              </div>
            </div>

            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline-custom w-100 py-3 justify-content-center"
            >
              <FaRoute className="text-primary me-2" />
              <span>Get Directions on Google Maps</span>
            </a>
          </div>

          <div className="col-lg-7">
            <div className="glass-card overflow-hidden p-2 rounded-4 shadow-lg" style={{ minHeight: '400px' }}>
              <iframe
                title="Google Maps Location"
                src={GOOGLE_MAPS_EMBED}
                width="100%"
                height="420"
                style={{ border: 0, borderRadius: '16px' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MapSection;
