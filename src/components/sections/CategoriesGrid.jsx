import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  FaBuildingColumns, FaLandmark, FaAddressCard, FaCarSide, FaUserGraduate, 
  FaUserTie, FaWallet, FaBoltLightning, FaPlaneDeparture, FaFileContract, FaPrint, FaLaptopCode, FaArrowRight 
} from 'react-icons/fa6';
import { CATEGORIES_LIST } from '../../utils/constants';

const categoryConfigMap = {
  "government-services": {
    icon: <FaBuildingColumns className="fs-3" />,
    color: "#2563EB",
    bg: "linear-gradient(135deg, rgba(37, 99, 235, 0.12) 0%, rgba(59, 130, 246, 0.22) 100%)"
  },
  "mp-online": {
    icon: <FaLandmark className="fs-3" />,
    color: "#059669",
    bg: "linear-gradient(135deg, rgba(16, 185, 129, 0.12) 0%, rgba(5, 150, 105, 0.22) 100%)"
  },
  "pan-card": {
    icon: <FaAddressCard className="fs-3" />,
    color: "#D97706",
    bg: "linear-gradient(135deg, rgba(245, 158, 11, 0.15) 0%, rgba(217, 119, 6, 0.22) 100%)"
  },
  "rto-services": {
    icon: <FaCarSide className="fs-3" />,
    color: "#DC2626",
    bg: "linear-gradient(135deg, rgba(239, 68, 68, 0.15) 0%, rgba(220, 38, 38, 0.22) 100%)"
  },
  "education-scholarship": {
    icon: <FaUserGraduate className="fs-3" />,
    color: "#0EA5E9",
    bg: "linear-gradient(135deg, rgba(6, 182, 212, 0.15) 0%, rgba(14, 165, 233, 0.22) 100%)"
  },
  "government-jobs": {
    icon: <FaUserTie className="fs-3" />,
    color: "#4F46E5",
    bg: "linear-gradient(135deg, rgba(99, 102, 241, 0.15) 0%, rgba(79, 70, 229, 0.22) 100%)"
  },
  "banking-aeps": {
    icon: <FaWallet className="fs-3" />,
    color: "#16A34A",
    bg: "linear-gradient(135deg, rgba(34, 197, 94, 0.15) 0%, rgba(22, 163, 74, 0.22) 100%)"
  },
  "utility-bills": {
    icon: <FaBoltLightning className="fs-3" />,
    color: "#CA8A04",
    bg: "linear-gradient(135deg, rgba(234, 179, 8, 0.18) 0%, rgba(202, 138, 4, 0.22) 100%)"
  },
  "travel-booking": {
    icon: <FaPlaneDeparture className="fs-3" />,
    color: "#0284C7",
    bg: "linear-gradient(135deg, rgba(14, 165, 233, 0.15) 0%, rgba(2, 132, 199, 0.22) 100%)"
  },
  "business-registration": {
    icon: <FaFileContract className="fs-3" />,
    color: "#DB2777",
    bg: "linear-gradient(135deg, rgba(236, 72, 153, 0.15) 0%, rgba(219, 39, 119, 0.22) 100%)"
  },
  "printing-documentation": {
    icon: <FaPrint className="fs-3" />,
    color: "#475569",
    bg: "linear-gradient(135deg, rgba(100, 116, 139, 0.15) 0%, rgba(71, 85, 105, 0.22) 100%)"
  },
  "digital-services": {
    icon: <FaLaptopCode className="fs-3" />,
    color: "#9333EA",
    bg: "linear-gradient(135deg, rgba(168, 85, 247, 0.15) 0%, rgba(147, 51, 234, 0.22) 100%)"
  },
};

const CategoriesGrid = () => {
  return (
    <section className="py-5">
      <div className="container">
        <div className="text-center max-w-xl mx-auto mb-5">
          <span className="badge bg-primary-soft text-primary px-3 py-2 rounded-pill fw-bold mb-2">EXPLORE CATEGORIES</span>
          <h2 className="display-6 fw-extrabold">All Digital & Government Categories</h2>
          <p className="text-muted fs-5">Select a category to view all available services and instant application requirements.</p>
        </div>

        <div className="row g-4">
          {CATEGORIES_LIST.map((cat, index) => {
            const config = categoryConfigMap[cat.slug] || {
              icon: <FaBuildingColumns className="fs-3" />,
              color: "#2563EB",
              bg: "linear-gradient(135deg, rgba(37, 99, 235, 0.12) 0%, rgba(59, 130, 246, 0.22) 100%)"
            };

            return (
              <div key={cat.id} className="col-xl-2 col-lg-3 col-md-4 col-sm-6 col-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -8, scale: 1.03 }}
                  transition={{ duration: 0.3, delay: index * 0.04 }}
                >
                  <Link to={`/services?cat=${cat.slug}`} className="text-decoration-none">
                    <div className="animated-glass-card p-4 h-100 d-flex flex-column align-items-start justify-content-between">
                      {/* Distinct Colorful Icon Circle */}
                      <div
                        className="d-flex align-items-center justify-content-center mb-3 shadow-sm"
                        style={{
                          width: '56px',
                          height: '56px',
                          borderRadius: '16px',
                          background: config.bg,
                          color: config.color,
                          boxShadow: `0 8px 20px -4px ${config.color}33`
                        }}
                      >
                        {config.icon}
                      </div>

                      <div>
                        <h5 className="fw-bold mb-1 text-dark-mode-white">{cat.name}</h5>
                        <span className="text-muted small">8+ Active Services &rarr;</span>
                      </div>

                      <div className="mt-3 pt-3 border-top w-100 d-flex justify-content-between align-items-center fw-semibold small" style={{ color: config.color }}>
                        <span>Apply Now</span>
                        <FaArrowRight />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CategoriesGrid;
