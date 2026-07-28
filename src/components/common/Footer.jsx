import React from 'react';
import { Link } from 'react-router-dom';
import { FaWhatsapp, FaPhone, FaEnvelope, FaLocationDot, FaFacebook, FaInstagram, FaTwitter, FaYoutube, FaArrowRight } from 'react-icons/fa6';
import { APP_NAME, APP_SLOGAN, DEFAULT_PHONE_NUMBER, DEFAULT_EMAIL, DEFAULT_ADDRESS, DEFAULT_HOURS } from '../../utils/constants';
import { openWhatsApp } from '../../utils/whatsapp';

const Footer = () => {
  return (
    <footer className="mt-5 border-top pt-5 pb-4 bg-card position-relative overflow-hidden">
      <div className="container">
        <div className="row g-4 mb-5">
          {/* Brand Info */}
          <div className="col-lg-4 col-md-6">
            <div className="d-flex align-items-center gap-2 mb-3">
              <div className="gradient-bg text-white rounded-3 p-2 d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
                <span className="fw-extrabold fs-4">D</span>
              </div>
              <div>
                <span className="fw-bold fs-5 tracking-tight d-block leading-tight">{APP_NAME}</span>
                <span className="text-muted small d-block">{APP_SLOGAN}</span>
              </div>
            </div>
            <p className="text-muted small mb-4">
              Your one-stop destination for MP Online services, PAN Card registration, RTO assistance, scholarship applications, banking, utility bill payments, and GST filing. Fast, reliable, and transparent digital assistance.
            </p>
            <div className="d-flex gap-3">
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="btn btn-outline-custom p-2 rounded-circle text-primary" aria-label="Facebook">
                <FaFacebook />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="btn btn-outline-custom p-2 rounded-circle text-danger" aria-label="Instagram">
                <FaInstagram />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="btn btn-outline-custom p-2 rounded-circle text-info" aria-label="Twitter">
                <FaTwitter />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="btn btn-outline-custom p-2 rounded-circle text-danger" aria-label="YouTube">
                <FaYoutube />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-lg-2 col-md-6">
            <h6 className="fw-bold mb-3 text-uppercase text-primary" style={{ letterSpacing: '1px', fontSize: '0.85rem' }}>Quick Links</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small">
              <li><Link to="/" className="text-muted text-decoration-none">Home</Link></li>
              <li><Link to="/about" className="text-muted text-decoration-none">About Us</Link></li>
              <li><Link to="/services" className="text-muted text-decoration-none">All Services</Link></li>
              <li><Link to="/gallery" className="text-muted text-decoration-none">Photo Gallery</Link></li>
              <li><Link to="/faq" className="text-muted text-decoration-none">Help & FAQ</Link></li>
              <li><Link to="/contact" className="text-muted text-decoration-none">Contact Us</Link></li>
            </ul>
          </div>

          {/* Popular Categories */}
          <div className="col-lg-3 col-md-6">
            <h6 className="fw-bold mb-3 text-uppercase text-primary" style={{ letterSpacing: '1px', fontSize: '0.85rem' }}>Top Services</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small">
              <li><Link to="/services?cat=mp-online" className="text-muted text-decoration-none">MP Online & Domicile</Link></li>
              <li><Link to="/services?cat=pan-card" className="text-muted text-decoration-none">New PAN Card & Correction</Link></li>
              <li><Link to="/services?cat=rto-services" className="text-muted text-decoration-none">Driving License & RTO</Link></li>
              <li><Link to="/services?cat=education-scholarship" className="text-muted text-decoration-none">Scholarships & College Forms</Link></li>
              <li><Link to="/services?cat=banking-aeps" className="text-muted text-decoration-none">Banking & AEPS Cash Out</Link></li>
              <li><Link to="/services?cat=business-registration" className="text-muted text-decoration-none">GST & Business Licenses</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="col-lg-3 col-md-6">
            <h6 className="fw-bold mb-3 text-uppercase text-primary" style={{ letterSpacing: '1px', fontSize: '0.85rem' }}>Contact Info</h6>
            <ul className="list-unstyled d-flex flex-column gap-3 small text-muted">
              <li className="d-flex align-items-start gap-2">
                <FaLocationDot className="text-primary mt-1 flex-shrink-0" />
                <span>{DEFAULT_ADDRESS}</span>
              </li>
              <li className="d-flex align-items-center gap-2">
                <FaPhone className="text-primary flex-shrink-0" />
                <a href={`tel:${DEFAULT_PHONE_NUMBER}`} className="text-muted text-decoration-none">{DEFAULT_PHONE_NUMBER}</a>
              </li>
              <li className="d-flex align-items-center gap-2">
                <FaWhatsapp className="text-success flex-shrink-0" />
                <span className="cursor-pointer text-success fw-semibold" onClick={() => openWhatsApp('Help Desk')}>
                  Chat on WhatsApp
                </span>
              </li>
              <li className="d-flex align-items-center gap-2">
                <FaEnvelope className="text-primary flex-shrink-0" />
                <span>{DEFAULT_EMAIL}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-top pt-4 d-flex flex-column flex-md-row align-items-center justify-content-between text-muted small gap-3">
          <div>
            © {new Date().getFullYear()} {APP_NAME}. All rights reserved. Designed for Fast Leads & Marketing.
          </div>
          <div className="d-flex gap-3">
            <Link to="/privacy" className="text-muted text-decoration-none">Privacy Policy</Link>
            <span>•</span>
            <Link to="/terms" className="text-muted text-decoration-none">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
