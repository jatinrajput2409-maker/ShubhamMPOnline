import React, { useState } from 'react';
import SEO from '../components/common/SEO';
import { motion } from 'framer-motion';

const GALLERY_ITEMS = [
  { id: 1, title: "Modern Service Desk Kiosk", category: "Center", image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80" },
  { id: 2, title: "High-Speed Document Scanner & Printer", category: "Equipment", image: "https://images.unsplash.com/photo-1612815150350-4d436c8413f9?auto=format&fit=crop&w=800&q=80" },
  { id: 3, title: "Official MP Online Authorization Award", category: "Awards", image: "https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?auto=format&fit=crop&w=800&q=80" },
  { id: 4, title: "Digital Operator Workstations", category: "Center", image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80" },
  { id: 5, title: "Customer Assistance Helpdesk", category: "Center", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80" },
  { id: 6, title: "Fast Biometric AEPS Cash Out Station", category: "Equipment", image: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=800&q=80" },
];

const Gallery = () => {
  const [filter, setFilter] = useState('All');

  const filteredItems = filter === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter(item => item.category === filter);

  return (
    <>
      <SEO
        title="Photo Gallery - Digital Service Center"
        description="View photos of our modern Digital Service Center, computer workstations, high-speed document processing infrastructure, and award credentials."
      />

      <section className="py-5 bg-card-hover border-bottom">
        <div className="container py-3 text-center max-w-2xl mx-auto">
          <span className="badge bg-primary-soft text-primary px-3 py-2 rounded-pill fw-bold mb-2">INFRASTRUCTURE</span>
          <h1 className="display-5 fw-extrabold mb-3">Center Photo Gallery</h1>
          <p className="text-muted fs-5">A glance at our modern digital service center and high-speed document processing setup.</p>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <div className="d-flex justify-content-center gap-2 mb-5">
            {['All', 'Center', 'Equipment', 'Awards'].map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`btn px-4 py-2 rounded-pill font-weight-semibold transition-all ${
                  filter === c ? 'btn-primary-custom' : 'btn-outline-custom'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="row g-4">
            {filteredItems.map((item, i) => (
              <div key={item.id} className="col-lg-4 col-md-6">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  className="glass-card overflow-hidden h-100 border shadow-sm"
                >
                  <div style={{ height: '240px', overflow: 'hidden' }}>
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-100 h-100 object-fit-cover transition-all transform hover:scale-105"
                      style={{ objectFit: 'cover' }}
                    />
                  </div>
                  <div className="p-4">
                    <span className="badge bg-primary-soft text-primary rounded-pill mb-2">{item.category}</span>
                    <h5 className="fw-bold mb-0 text-dark-mode-white">{item.title}</h5>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Gallery;
