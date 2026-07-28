import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { FaWhatsapp, FaBars, FaXmark, FaLandmark, FaShieldHalved } from 'react-icons/fa6';
import { APP_NAME } from '../../utils/constants';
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
      className={`sticky-top transition-all ${isScrolled ? 'glass-nav py-2' : 'py-3'}`}
      style={{ zIndex: 1050 }}
    >
      <div className="container">
        <div className="floating-capsule-nav">
          <nav className="navbar navbar-expand-lg py-0">
            <div className="container-fluid px-0">
              {/* Brand Logo & Authorized Kiosk Emblem */}
              <Link to="/" className="navbar-brand d-flex align-items-center gap-2.5 py-0 me-0">
                <div
                  className="gradient-bg text-white rounded-circle p-2.5 d-flex align-items-center justify-content-center shadow-sm"
                  style={{ width: '44px', height: '44px' }}
                >
                  <FaLandmark className="fs-5 text-white" />
                </div>
                <div>
                  <span className="fw-extrabold fs-5 tracking-tight d-block leading-tight text-dark-mode-white">
                    {APP_NAME}
                  </span>
                  <span className="badge bg-primary-soft text-primary fw-bold text-uppercase d-inline-flex align-items-center gap-1" style={{ fontSize: '0.62rem', letterSpacing: '0.5px' }}>
                    <FaShieldHalved className="text-primary" /> MP ONLINE KIOSK
                  </span>
                </div>
              </Link>

              {/* Mobile Actions & Toggle */}
              <div className="d-flex align-items-center gap-2 d-lg-none">
                <button
                  onClick={() => openWhatsApp('Quick Inquiry')}
                  className="btn btn-sm btn-whatsapp-custom p-2 rounded-circle d-flex align-items-center justify-content-center"
                  style={{ width: '38px', height: '38px' }}
                  title="WhatsApp"
                >
                  <FaWhatsapp className="fs-5" />
                </button>
                <button
                  className="btn btn-outline-custom p-2 border-0 fs-5 d-flex align-items-center justify-content-center"
                  onClick={() => setIsNavOpen(!isNavOpen)}
                  aria-label="Toggle Navigation"
                  style={{ width: '40px', height: '40px' }}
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
                <div className="d-flex align-items-center gap-3">
                  <button
                    onClick={() => openWhatsApp('General Inquiry Desk')}
                    className="btn btn-whatsapp-custom shadow-sm d-inline-flex align-items-center gap-2"
                  >
                    <FaWhatsapp className="fs-5" />
                    <span>WhatsApp Desk</span>
                  </button>
                </div>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
