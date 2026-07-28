import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { FaWhatsapp, FaBars, FaXmark, FaBuildingColumns, FaCircleCheck } from 'react-icons/fa6';
import { openWhatsApp } from '../../utils/whatsapp';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isNavOpen, setIsNavOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile nav on route change
  useEffect(() => {
    setIsNavOpen(false);
  }, [location]);

  return (
    <header
      className="sticky-top executive-nav-header"
      style={{ zIndex: 1050, minHeight: '76px', display: 'flex', alignItems: 'center' }}
    >
      <nav className="navbar navbar-expand-lg py-0 w-100">
        <div className="container">
          {/* Executive Brand Logo & Authorized Kiosk Emblem */}
          <Link to="/" className="navbar-brand d-flex align-items-center py-0 me-0 text-decoration-none" style={{ gap: '10px' }}>
            <div
              className="d-flex align-items-center justify-content-center text-white shadow-sm flex-shrink-0"
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #1E40AF 0%, #2563EB 50%, #10B981 100%)',
                boxShadow: '0 4px 12px -2px rgba(37, 99, 235, 0.3)'
              }}
            >
              <FaBuildingColumns className="fs-5 text-white" />
            </div>

            <div className="d-flex flex-column justify-content-center">
              <div className="d-flex align-items-center" style={{ gap: '4px' }}>
                <span className="fw-extrabold fs-5 tracking-tight" style={{ color: '#1E40AF', lineHeight: 1.1 }}>Digital</span>
                <span className="fw-extrabold fs-5 tracking-tight text-dark-mode-white" style={{ lineHeight: 1.1 }}>Service</span>
                <span className="fw-extrabold fs-5 tracking-tight" style={{ color: '#059669', lineHeight: 1.1 }}>Center</span>
              </div>
              <div className="d-flex align-items-center" style={{ marginTop: '3px' }}>
                <span className="badge bg-success-soft text-success fw-bold text-uppercase d-inline-flex align-items-center gap-1" style={{ fontSize: '0.58rem', letterSpacing: '0.4px', padding: '2px 6px' }}>
                  <FaCircleCheck className="text-success" /> MP ONLINE & GOVT PORTAL
                </span>
              </div>
            </div>
          </Link>

          {/* Mobile Actions & Toggle */}
          <div className="d-flex align-items-center gap-2 d-lg-none">
            <button
              onClick={() => openWhatsApp('Quick Inquiry')}
              className="btn-whatsapp-icon flex-shrink-0"
              style={{ width: '36px', height: '36px' }}
              title="WhatsApp"
            >
              <FaWhatsapp className="fs-6" />
            </button>
            <button
              className="btn btn-outline-custom p-2 border-0 fs-5 d-flex align-items-center justify-content-center"
              onClick={() => setIsNavOpen(!isNavOpen)}
              aria-label="Toggle Navigation"
              style={{ width: '38px', height: '38px' }}
            >
              {isNavOpen ? <FaXmark /> : <FaBars />}
            </button>
          </div>

          {/* Nav Links Menu */}
          <div className={`collapse navbar-collapse ${isNavOpen ? 'show mt-3 glass-card p-3 shadow-lg rounded-4' : ''}`}>
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0 fw-semibold gap-lg-1">
              <li className="nav-item">
                <NavLink to="/" className={({ isActive }) => `nav-link nav-link-item ${isActive ? 'active-link' : ''}`}>
                  Home
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/services" className={({ isActive }) => `nav-link nav-link-item ${isActive ? 'active-link' : ''}`}>
                  All Services (100+)
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/about" className={({ isActive }) => `nav-link nav-link-item ${isActive ? 'active-link' : ''}`}>
                  About Us
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/gallery" className={({ isActive }) => `nav-link nav-link-item ${isActive ? 'active-link' : ''}`}>
                  Gallery
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/faq" className={({ isActive }) => `nav-link nav-link-item ${isActive ? 'active-link' : ''}`}>
                  FAQ
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/contact" className={({ isActive }) => `nav-link nav-link-item ${isActive ? 'active-link' : ''}`}>
                  Contact Us
                </NavLink>
              </li>
            </ul>

            {/* Right Action Button */}
            <div className="d-flex align-items-center gap-2">
              <button
                onClick={() => openWhatsApp('General Inquiry Desk')}
                className="btn btn-whatsapp-custom btn-nav-action shadow-sm d-inline-flex align-items-center gap-1.5"
              >
                <FaWhatsapp className="fs-6" />
                <span>WhatsApp Desk</span>
              </button>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
