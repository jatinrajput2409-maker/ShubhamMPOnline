import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { 
  FaChartPie, FaGears, FaFolderTree, FaEnvelopeOpenText, 
  FaComments, FaImages, FaCircleQuestion, FaSliders, FaRightFromBracket,
  FaBars, FaXmark, FaGlobe, FaShieldHalved
} from 'react-icons/fa6';
import { useAuth } from '../../context/AuthContext';
import ThemeToggle from '../common/ThemeToggle';
import { APP_NAME } from '../../utils/constants';

const AdminLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const navSections = [
    {
      title: "Main Dashboard",
      items: [
        { label: 'Dashboard Overview', path: '/admin/dashboard', icon: <FaChartPie /> },
        { label: 'Customer Leads', path: '/admin/leads', icon: <FaEnvelopeOpenText />, badge: 'Live' },
      ]
    },
    {
      title: "Catalog & Content",
      items: [
        { label: 'Manage Services', path: '/admin/services', icon: <FaGears /> },
        { label: 'Manage Categories', path: '/admin/categories', icon: <FaFolderTree /> },
        { label: 'Job Vacancies (New)', path: '/admin/vacancies', icon: <FaBullhorn />, badge: 'Hot' },
        { label: 'Testimonials', path: '/admin/testimonials', icon: <FaComments /> },
        { label: 'Gallery Photos', path: '/admin/gallery', icon: <FaImages /> },
        { label: 'FAQ Support', path: '/admin/faqs', icon: <FaCircleQuestion /> },
      ]
    },
    {
      title: "System Control",
      items: [
        { label: 'Website Settings', path: '/admin/settings', icon: <FaSliders /> },
      ]
    }
  ];

  return (
    <div className="min-vh-100 bg-main">
      {/* Mobile Drawer Backdrop */}
      {isSidebarOpen && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50 z-3 d-lg-none"
          style={{ backdropFilter: 'blur(4px)' }}
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}

      {/* Modern Admin Sidebar */}
      <aside className={`admin-sidebar ${isSidebarOpen ? 'mobile-open' : ''}`}>
        <div className="d-flex flex-column h-100 justify-content-between overflow-y-auto scrollbar-none">
          <div>
            {/* Sidebar Brand Header */}
            <div className="d-flex align-items-center justify-content-between pb-3 mb-2 border-bottom">
              <div className="d-flex align-items-center gap-2.5">
                <div className="gradient-bg text-white rounded-3 p-2 d-flex align-items-center justify-content-center shadow-sm" style={{ width: '38px', height: '38px' }}>
                  <FaShieldHalved className="fs-5" />
                </div>
                <div>
                  <h6 className="fw-bold mb-0 leading-tight text-dark-mode-white">{APP_NAME}</h6>
                  <span className="badge bg-success-soft text-success p-0 fw-semibold" style={{ fontSize: '0.68rem' }}>● Admin Console</span>
                </div>
              </div>
              <button
                className="btn btn-sm text-muted d-lg-none rounded-circle p-1"
                onClick={() => setIsSidebarOpen(false)}
                aria-label="Close sidebar"
              >
                <FaXmark className="fs-5" />
              </button>
            </div>

            {/* Navigation Group Sections */}
            <nav className="d-flex flex-column gap-1">
              {navSections.map((section, idx) => (
                <div key={idx}>
                  <div className="admin-nav-section-title">{section.title}</div>
                  {section.items.map((item) => (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      className={({ isActive }) => `admin-nav-item ${isActive ? 'active' : ''}`}
                      onClick={() => setIsSidebarOpen(false)}
                    >
                      <span className="admin-nav-item-icon">{item.icon}</span>
                      <span className="flex-grow-1">{item.label}</span>
                      {item.badge && (
                        <span className="badge bg-danger rounded-pill px-2 py-0.5 text-uppercase" style={{ fontSize: '0.65rem' }}>
                          {item.badge}
                        </span>
                      )}
                    </NavLink>
                  ))}
                </div>
              ))}
            </nav>
          </div>

          {/* Sidebar Footer Section */}
          <div className="pt-3 border-top mt-4">
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="admin-nav-item text-primary mb-2 bg-primary-soft justify-content-center fw-bold"
            >
              <FaGlobe className="fs-5" />
              <span>Public Website</span>
            </a>

            <div className="d-flex align-items-center justify-content-between p-2 rounded-3 bg-card-hover border">
              <div className="d-flex align-items-center gap-2">
                <div className="gradient-bg text-white rounded-circle d-flex align-items-center justify-content-center fw-bold text-uppercase" style={{ width: '34px', height: '34px' }}>
                  {user?.username ? user.username.charAt(0) : 'A'}
                </div>
                <div>
                  <h6 className="fw-bold mb-0 small text-dark-mode-white">{user?.username || 'Administrator'}</h6>
                  <span className="text-muted small d-block" style={{ fontSize: '0.65rem' }}>Super Admin</span>
                </div>
              </div>

              <button
                onClick={handleLogout}
                className="btn btn-sm btn-outline-danger p-2 rounded-circle"
                title="Sign Out"
              >
                <FaRightFromBracket />
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area Wrapper */}
      <div className="admin-main-wrapper position-relative min-vh-100 d-flex flex-column">
        {/* Top Navbar */}
        <header className="glass-nav py-3 px-4 sticky-top d-flex align-items-center justify-content-between" style={{ zIndex: 1030 }}>
          <div className="d-flex align-items-center gap-3">
            <button
              className="btn btn-outline-custom p-2 d-lg-none"
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              aria-label="Toggle Menu"
            >
              <FaBars />
            </button>
            <div>
              <h5 className="fw-bold mb-0 text-dark-mode-white">Control Panel Dashboard</h5>
              <span className="text-muted small d-none d-md-block" style={{ fontSize: '0.75rem' }}>
                Manage Services, Categories, Inquiries & Settings
              </span>
            </div>
          </div>

          <div className="d-flex align-items-center gap-3">
            <ThemeToggle />
            <div className="ps-3 border-start d-none d-sm-block">
              <span className="badge bg-success-soft text-success px-3 py-2 rounded-pill fw-semibold">
                ● Live API Connected
              </span>
            </div>
          </div>
        </header>

        {/* Content Body */}
        <main className="p-4 flex-grow-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
