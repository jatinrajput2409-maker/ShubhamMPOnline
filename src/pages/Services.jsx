import React, { useState, useEffect } from 'react';
import SEO from '../components/common/SEO';
import { useSearchParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaMagnifyingGlass, FaWhatsapp, FaClock, FaCheck, FaWandMagicSparkles, FaArrowRight, FaLayerGroup, FaShieldHalved,
  FaIdCard, FaLandmark, FaCar, FaGraduationCap, FaBriefcase, FaFileContract, FaPiggyBank, FaReceipt, FaPlane, FaPrint, FaPassport, FaBuildingColumns
} from 'react-icons/fa6';
import { serviceApi, categoryApi } from '../services/api';
import { openWhatsApp } from '../utils/whatsapp';
import { CATEGORIES_LIST, DEFAULT_SERVICES_LIST } from '../utils/constants';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.1
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 35, scale: 0.94 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 260, damping: 22 }
  },
  exit: {
    opacity: 0,
    scale: 0.9,
    y: 20,
    transition: { duration: 0.2 }
  }
};

const getServiceIcon = (service) => {
  const text = (service.categorySlug || service.categoryName || service.title || '').toLowerCase();
  if (text.includes('pan') || text.includes('voter') || text.includes('aadhaar') || text.includes('card')) return <FaIdCard />;
  if (text.includes('mp') || text.includes('domicile') || text.includes('income') || text.includes('district') || text.includes('niwas')) return <FaLandmark />;
  if (text.includes('rto') || text.includes('driving') || text.includes('license') || text.includes('vehicle')) return <FaCar />;
  if (text.includes('education') || text.includes('scholarship') || text.includes('school') || text.includes('college')) return <FaGraduationCap />;
  if (text.includes('job') || text.includes('bharti') || text.includes('vacancy') || text.includes('recruitment')) return <FaBriefcase />;
  if (text.includes('gst') || text.includes('business') || text.includes('registration')) return <FaFileContract />;
  if (text.includes('bank') || text.includes('aeps') || text.includes('money') || text.includes('cash')) return <FaPiggyBank />;
  if (text.includes('bill') || text.includes('utility') || text.includes('electric')) return <FaReceipt />;
  if (text.includes('travel') || text.includes('flight') || text.includes('train') || text.includes('ticket')) return <FaPlane />;
  if (text.includes('passport')) return <FaPassport />;
  if (text.includes('print') || text.includes('document')) return <FaPrint />;
  return <FaBuildingColumns />;
};

const Services = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategoryParam = searchParams.get('cat') || 'all';
  const searchQueryParam = searchParams.get('search') || '';

  const [services, setServices] = useState(DEFAULT_SERVICES_LIST);
  const [categories, setCategories] = useState(CATEGORIES_LIST);
  const [selectedCategory, setSelectedCategory] = useState(activeCategoryParam);
  const [searchTerm, setSearchTerm] = useState(searchQueryParam);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    serviceApi.getAllServices()
      .then(res => {
        if (res.data && res.data.length > 0) setServices(res.data);
      })
      .catch(() => console.log('Using fallback services list'))
      .finally(() => setLoading(false));

    categoryApi.getAllCategories()
      .then(res => {
        if (res.data && res.data.length > 0) setCategories(res.data);
      })
      .catch(() => console.log('Using default categories fallback'));
  }, []);

  useEffect(() => {
    if (searchParams.get('cat')) setSelectedCategory(searchParams.get('cat'));
    if (searchParams.get('search')) setSearchTerm(searchParams.get('search'));
  }, [searchParams]);

  const handleCategorySelect = (slug) => {
    setSelectedCategory(slug);
    const newParams = new URLSearchParams(searchParams);
    if (slug === 'all') newParams.delete('cat');
    else newParams.set('cat', slug);
    setSearchParams(newParams);
  };

  const filteredServices = services.filter(service => {
    const matchesCategory = selectedCategory === 'all' || service.categorySlug === selectedCategory;
    const matchesSearch = !searchTerm || 
      service.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (service.shortDescription && service.shortDescription.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (service.requirements && service.requirements.toLowerCase().includes(searchTerm.toLowerCase()));
    
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <SEO 
        title="All Digital Services Catalog - PAN Card, MP Online, RTO, Scholarships"
        description="Browse 100+ official MP Online and Digital Services. PAN Card, Domicile, Driving License, Scholarship, Banking, and Business Registration."
      />

      {/* Page Header */}
      <section className="py-5 gradient-bg text-white position-relative">
        <div className="container py-3">
          <div className="max-w-2xl">
            <span className="badge bg-white text-primary px-3 py-1.5 rounded-pill fw-bold mb-3">
              🏛️ 100+ OFFICIAL MP ONLINE & GOVT SERVICES
            </span>
            <h1 className="display-4 fw-extrabold text-white mb-3">Service Catalog & Document Desk</h1>
            <p className="lead text-white-50 fs-5 mb-0">
              Select any service to view required documents, processing time, and official portal links. 1-click WhatsApp application!
            </p>
          </div>
        </div>
      </section>

      {/* Search & Categories Filter Section */}
      <section className="py-5">
        <div className="container">
          {/* Search Bar */}
          <div className="glass-card p-3 p-md-4 mb-5 border shadow-sm rounded-4">
            <div className="row g-3 align-items-center">
              <div className="col-md-8">
                <div className="input-group input-group-lg">
                  <span className="input-group-text bg-transparent border-0 text-muted ps-3">
                    <FaMagnifyingGlass className="text-primary" />
                  </span>
                  <input
                    type="text"
                    className="form-control border-0 bg-transparent shadow-none fs-6"
                    placeholder="Search services by name (e.g. PAN Card, Domicile, Driving License, Scholarship)..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                  {searchTerm && (
                    <button onClick={() => setSearchTerm('')} className="btn btn-link text-muted pe-3 text-decoration-none">
                      Clear
                    </button>
                  )}
                </div>
              </div>
              <div className="col-md-4 text-md-end">
                <span className="badge bg-primary-soft text-primary px-3 py-2 rounded-pill fw-bold">
                  {filteredServices.length} Services Found
                </span>
              </div>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="d-flex align-items-center gap-2 overflow-x-auto pb-3 mb-4 no-scrollbar">
            <button
              onClick={() => handleCategorySelect('all')}
              className={`btn px-4 py-2.5 rounded-pill text-nowrap font-weight-semibold shadow-sm transition-all ${
                selectedCategory === 'all' ? 'btn-primary-custom' : 'btn-outline-custom'
              }`}
            >
              All Services
            </button>

            {categories.map((cat) => (
              <button
                key={cat.id || cat.slug}
                onClick={() => handleCategorySelect(cat.slug)}
                className={`btn px-4 py-2.5 rounded-pill text-nowrap font-weight-semibold shadow-sm transition-all ${
                  selectedCategory === cat.slug ? 'btn-primary-custom' : 'btn-outline-custom'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Result Counter */}
          <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center mb-4 gap-3">
            <div className="d-flex align-items-center gap-2">
              <span className="text-muted small fw-semibold">
                Showing <strong className="text-primary">{filteredServices.length}</strong> active digital services
              </span>
              {searchTerm && (
                <span className="badge bg-primary-soft text-primary px-3 py-1 rounded-pill">
                  Filtered by: "{searchTerm}"
                </span>
              )}
            </div>

            <div className="d-flex align-items-center gap-2">
              <span className="badge bg-success-soft text-success px-3 py-2 rounded-pill fw-bold small">
                ● Live Processing Active
              </span>
            </div>
          </div>

          {/* Animated Executive Services Grid */}
          <AnimatePresence mode="wait">
            {filteredServices.length > 0 ? (
              <motion.div
                key={selectedCategory + searchTerm}
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
                className="row g-4"
              >
                {filteredServices.map((service) => (
                  <div key={service.id || service.slug} className="col-xxl-3 col-xl-4 col-md-6">
                    <motion.div
                      variants={cardVariants}
                      whileHover={{ y: -6 }}
                      className="h-100 position-relative"
                    >
                      <div className="pro-service-card p-4 h-100 d-flex flex-column justify-content-between">
                        <div>
                          {/* Card Top Header */}
                          <div className="d-flex justify-content-between align-items-start mb-3">
                            <div className="d-flex align-items-center gap-2.5">
                              <div className="pro-badge-icon">
                                {getServiceIcon(service)}
                              </div>
                              <div>
                                <span className="badge bg-primary-soft text-primary px-2.5 py-1 rounded-pill fw-bold" style={{ fontSize: '0.72rem' }}>
                                  {service.categoryName || 'Government'}
                                </span>
                                <span className="d-block text-muted mt-0.5" style={{ fontSize: '0.7rem' }}>
                                  <FaClock className="text-warning me-1" /> {service.processingTime || '24-48 Hours'}
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Title */}
                          <h5 className="fw-bold mb-2 fs-5">
                            <Link to={`/service/${service.slug}`} className="text-decoration-none text-dark-mode-white hover-primary leading-snug">
                              {service.title}
                            </Link>
                          </h5>

                          {/* Short Description */}
                          <p className="text-muted small mb-3 leading-relaxed" style={{ fontSize: '0.875rem' }}>
                            {service.shortDescription || service.description}
                          </p>

                          {/* Required Documents Badge Preview */}
                          {service.requirements && (
                            <div className="p-2.5 rounded-3 bg-light border mb-4">
                              <span className="fw-bold d-block text-uppercase text-muted mb-1" style={{ fontSize: '0.65rem', letterSpacing: '0.5px' }}>
                                📄 Required Documents (क्या-क्या लगेगा):
                              </span>
                              <span className="text-muted small d-block text-truncate" style={{ fontSize: '0.78rem' }} title={service.requirements}>
                                {service.requirements}
                              </span>
                            </div>
                          )}
                        </div>

                        {/* Card Footer Actions */}
                        <div className="pt-3 border-top d-flex align-items-center justify-content-between gap-2">
                          <button
                            onClick={() => openWhatsApp(`Service Inquiry: ${service.title}`)}
                            className="btn btn-sm btn-whatsapp-custom px-3 py-2"
                          >
                            <FaWhatsapp />
                            <span>Apply Now</span>
                          </button>

                          <Link
                            to={`/service/${service.slug}`}
                            className="btn btn-sm btn-outline-custom px-3 py-2 d-inline-flex align-items-center gap-1"
                          >
                            <span>View Details</span>
                            <FaArrowRight style={{ fontSize: '0.75rem' }} />
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                ))}
              </motion.div>
            ) : (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-5 glass-card p-5 my-4"
              >
                <div className="fs-1 mb-3">🔍</div>
                <h4 className="fw-bold">No matching service found</h4>
                <p className="text-muted mb-4">Try searching with a different keyword or browse by categories.</p>
                <button 
                  onClick={() => { setSelectedCategory('all'); setSearchTerm(''); }}
                  className="btn btn-primary-custom"
                >
                  Reset All Filters
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </>
  );
};

export default Services;
