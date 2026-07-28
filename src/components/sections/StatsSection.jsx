import React from 'react';
import { motion } from 'framer-motion';
import { FaLaptop, FaFaceSmile, FaCheckDouble, FaAward } from 'react-icons/fa6';

const STATS = [
  { icon: <FaLaptop className="fs-2 text-primary" />, value: "100+", label: "Digital Services Available" },
  { icon: <FaFaceSmile className="fs-2 text-success" />, value: "15,000+", label: "Satisfied Customers" },
  { icon: <FaCheckDouble className="fs-2 text-warning" />, value: "99.8%", label: "Application Success Rate" },
  { icon: <FaAward className="fs-2 text-info" />, value: "10+ Yrs", label: "Trusted Industry Experience" }
];

const StatsSection = () => {
  return (
    <section className="py-5 position-relative">
      <div className="container">
        <div className="row g-4 text-center">
          {STATS.map((stat, i) => (
            <div key={i} className="col-lg-3 col-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -8, scale: 1.05 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="glass-card p-4 h-100 border text-center"
                style={{
                  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(244, 247, 254, 0.9) 100%)',
                  boxShadow: '0 15px 35px -10px rgba(37, 99, 235, 0.15), inset 0 1px 1px rgba(255, 255, 255, 0.8)',
                  borderRadius: '20px'
                }}
              >
                <div
                  className="d-inline-flex align-items-center justify-content-center mb-3 rounded-4 p-3 shadow-sm"
                  style={{ background: 'rgba(37, 99, 235, 0.08)', width: '60px', height: '60px' }}
                >
                  {stat.icon}
                </div>
                <h2 className="display-6 fw-extrabold mb-1 gradient-text">{stat.value}</h2>
                <p className="mb-0 text-muted fw-bold small text-uppercase" style={{ letterSpacing: '0.5px' }}>
                  {stat.label}
                </p>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
