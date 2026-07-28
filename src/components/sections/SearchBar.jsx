import React, { useState, useEffect } from 'react';
import { FaMagnifyingGlass, FaXmark, FaWhatsapp, FaArrowRight } from 'react-icons/fa6';
import { useNavigate } from 'react-router-dom';
import { openWhatsApp } from '../../utils/whatsapp';

const SearchBar = ({ services = [] }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (searchTerm.trim().length > 1) {
      const filtered = services.filter(s =>
        s.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (s.shortDescription && s.shortDescription.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (s.categoryName && s.categoryName.toLowerCase().includes(searchTerm.toLowerCase()))
      );
      setResults(filtered.slice(0, 6));
      setIsOpen(true);
    } else {
      setResults([]);
      setIsOpen(false);
    }
  }, [searchTerm, services]);

  const handleSelect = (slug) => {
    setIsOpen(false);
    setSearchTerm('');
    navigate(`/service/${slug}`);
  };

  return (
    <div className="position-relative w-100 max-w-2xl mx-auto my-4" style={{ maxWidth: '680px' }}>
      <div className="glass-card p-2 rounded-pill d-flex align-items-center shadow-lg border">
        <div className="ps-3 pe-2 text-primary fs-5">
          <FaMagnifyingGlass />
        </div>
        <input
          type="text"
          className="form-control border-0 bg-transparent shadow-none fs-5 py-2"
          placeholder="Search 100+ services (e.g. PAN Card, Domicile, DL, Scholarship)..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        {searchTerm && (
          <button
            className="btn btn-link text-muted pe-3 border-0"
            onClick={() => setSearchTerm('')}
          >
            <FaXmark />
          </button>
        )}
        <button
          className="btn btn-primary-custom px-4 py-2"
          onClick={() => {
            if (searchTerm) navigate(`/services?search=${encodeURIComponent(searchTerm)}`);
          }}
        >
          Search
        </button>
      </div>

      {/* Instant Auto-Complete Dropdown */}
      {isOpen && (
        <div className="position-absolute top-100 start-0 end-0 mt-2 glass-card p-3 shadow-lg z-3 rounded-4 border">
          <div className="d-flex justify-content-between align-items-center mb-2 px-2">
            <span className="text-muted small fw-bold text-uppercase">Matching Services ({results.length})</span>
            <span className="text-muted small">Press ESC to close</span>
          </div>

          {results.length > 0 ? (
            <div className="d-flex flex-column gap-2">
              {results.map((service) => (
                <div
                  key={service.id || service.slug}
                  className="d-flex align-items-center justify-content-between p-2 rounded-3 hover-bg cursor-pointer transition-all"
                  style={{ cursor: 'pointer' }}
                  onClick={() => handleSelect(service.slug)}
                >
                  <div className="d-flex align-items-center gap-3">
                    <div className="bg-primary-soft p-2 rounded-3 text-primary fw-bold">
                      📄
                    </div>
                    <div>
                      <h6 className="fw-bold mb-0 text-dark-mode-white">{service.title}</h6>
                      <span className="text-muted small">{service.categoryName || 'Government Service'} • {service.processingTime || 'Fast Processing'}</span>
                    </div>
                  </div>

                  <div className="d-flex align-items-center gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        openWhatsApp(service.title);
                      }}
                      className="btn btn-sm btn-whatsapp-custom px-3 py-1 text-nowrap"
                    >
                      <FaWhatsapp /> Apply
                    </button>
                    <FaArrowRight className="text-muted fs-6" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-4">
              <p className="text-muted mb-2">No exact service found for "{searchTerm}"</p>
              <button
                onClick={() => openWhatsApp(`Custom Inquiry for: ${searchTerm}`)}
                className="btn btn-sm btn-whatsapp-custom"
              >
                <FaWhatsapp /> Ask Us on WhatsApp
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
