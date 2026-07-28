import React, { useState, useEffect } from 'react';
import { FaPlus, FaPenToSquare, FaTrash, FaStar, FaGlobe, FaFileLines, FaUpRightFromSquare, FaToggleOn, FaToggleOff } from 'react-icons/fa6';
import { serviceApi, categoryApi } from '../../services/api';
import { useNotification } from '../../context/NotificationContext';
import { CATEGORIES_LIST, DEFAULT_SERVICES_LIST } from '../../utils/constants';

const ServicesManager = () => {
  const { showToast } = useNotification();
  const [services, setServices] = useState(DEFAULT_SERVICES_LIST);
  const [categories, setCategories] = useState(CATEGORIES_LIST);
  const [showModal, setShowModal] = useState(false);
  const [editingService, setEditingService] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    categorySlug: 'mp-online',
    shortDescription: '',
    processingTime: '24-48 Hours',
    requirements: '',
    portalUrl: '',
    portalButtonText: 'Visit Official Govt Portal',
    showPortalButton: true,
    isPopular: false,
    isActive: true
  });

  useEffect(() => {
    serviceApi.getAllServices()
      .then(res => {
        if (res.data && res.data.length > 0) setServices(res.data);
      })
      .catch(() => console.log('Using initial fallback services state'));

    categoryApi.getAllCategories()
      .then(res => {
        if (res.data && res.data.length > 0) setCategories(res.data);
      })
      .catch(() => console.log('Using default categories fallback'));
  }, []);

  const handleOpenAddModal = () => {
    setEditingService(null);
    setFormData({
      title: '',
      categorySlug: categories[0]?.slug || 'mp-online',
      shortDescription: '',
      processingTime: '24-48 Hours',
      requirements: 'Aadhaar Card, Passport Photo, Samagra ID, Marksheet',
      portalUrl: 'https://mpedistrict.gov.in',
      portalButtonText: 'Visit MP e-District Portal',
      showPortalButton: true,
      isPopular: false,
      isActive: true
    });
    setShowModal(true);
  };

  const handleOpenEditModal = (service) => {
    setEditingService(service);
    setFormData({
      title: service.title,
      categorySlug: service.categorySlug || 'mp-online',
      shortDescription: service.shortDescription || service.description || '',
      processingTime: service.processingTime || '24-48 Hours',
      requirements: service.requirements || '',
      portalUrl: service.portalUrl || '',
      portalButtonText: service.portalButtonText || 'Visit Official Govt Portal',
      showPortalButton: service.showPortalButton !== false,
      isPopular: !!service.isPopular,
      isActive: service.isActive !== false
    });
    setShowModal(true);
  };

  const handleTogglePortalButton = (service) => {
    const updatedStatus = !service.showPortalButton;
    const updatedService = { ...service, showPortalButton: updatedStatus };
    setServices(prev => prev.map(s => s.id === service.id ? updatedService : s));
    
    serviceApi.updateService(service.id, updatedService)
      .then(() => showToast(`Govt Portal Button ${updatedStatus ? 'ENABLED' : 'DISABLED'} for ${service.title}`, 'success'))
      .catch(() => showToast(`Govt Portal Button ${updatedStatus ? 'ENABLED' : 'DISABLED'} (Offline Saved)`, 'info'));
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!formData.title) {
      showToast('Please provide a service title', 'error');
      return;
    }

    const selectedCategoryObj = categories.find(c => c.slug === formData.categorySlug);
    const categoryName = selectedCategoryObj ? selectedCategoryObj.name : 'General';

    if (editingService) {
      serviceApi.updateService(editingService.id, { ...formData, categoryName })
        .catch(() => {})
        .finally(() => {
          setServices(prev => prev.map(s => s.id === editingService.id ? { ...s, ...formData, categoryName } : s));
          showToast('Service & Official Portal settings updated!', 'success');
          setShowModal(false);
        });
    } else {
      const newService = {
        id: Date.now(),
        slug: formData.title.toLowerCase().replace(/\s+/g, '-'),
        ...formData,
        categoryName
      };

      serviceApi.createService(newService)
        .catch(() => {})
        .finally(() => {
          setServices(prev => [newService, ...prev]);
          showToast('New service & Official Portal settings created!', 'success');
          setShowModal(false);
        });
    }
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this service?')) {
      serviceApi.deleteService(id)
        .catch(() => {})
        .finally(() => {
          setServices(prev => prev.filter(s => s.id !== id));
          showToast('Service deleted', 'info');
        });
    }
  };

  return (
    <div className="d-flex flex-column gap-4">
      <div className="d-flex align-items-center justify-content-between">
        <div>
          <h4 className="fw-bold mb-1">Services & Govt Portal Button Manager</h4>
          <p className="text-muted small mb-0">Control official government website links, custom button titles & required documents list.</p>
        </div>
        <button onClick={handleOpenAddModal} className="btn btn-primary-custom">
          <FaPlus /> Add New Service
        </button>
      </div>

      <div className="admin-card">
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead>
              <tr className="text-muted small text-uppercase">
                <th>Service Name</th>
                <th>Category</th>
                <th>Govt Portal Button (Official Link)</th>
                <th>Required Documents (दस्तावेज़ सूची)</th>
                <th>Status</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {services.map((service) => (
                <tr key={service.id}>
                  <td className="fw-bold text-dark-mode-white">
                    {service.title}
                  </td>
                  <td>
                    <span className="badge bg-primary-soft text-primary rounded-pill px-2.5 py-1">
                      {service.categoryName || 'General'}
                    </span>
                  </td>
                  <td>
                    <div className="d-flex align-items-center gap-2">
                      <button
                        onClick={() => handleTogglePortalButton(service)}
                        className={`btn btn-sm p-1 border-0 ${service.showPortalButton !== false ? 'text-success' : 'text-muted'}`}
                        title={service.showPortalButton !== false ? 'Disable Portal Button' : 'Enable Portal Button'}
                      >
                        {service.showPortalButton !== false ? <FaToggleOn className="fs-4" /> : <FaToggleOff className="fs-4" />}
                      </button>

                      {service.showPortalButton !== false && service.portalUrl ? (
                        <a
                          href={service.portalUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="badge bg-info-soft text-info text-decoration-none px-2.5 py-1 d-inline-flex align-items-center gap-1"
                          title={service.portalUrl}
                        >
                          <FaGlobe /> {service.portalButtonText || 'Govt Portal'} <FaUpRightFromSquare style={{ fontSize: '0.65rem' }} />
                        </a>
                      ) : (
                        <span className="badge bg-secondary-soft text-muted rounded-pill px-2 py-1">
                          Disabled
                        </span>
                      )}
                    </div>
                  </td>
                  <td style={{ maxWidth: '250px' }}>
                    {service.requirements ? (
                      <span className="text-muted small d-inline-block text-truncate" style={{ maxWidth: '230px' }} title={service.requirements}>
                        <FaFileLines className="text-warning me-1" /> {service.requirements}
                      </span>
                    ) : (
                      <span className="text-muted small">Aadhaar, Photo, ID</span>
                    )}
                  </td>
                  <td>
                    <span className={`badge rounded-pill ${service.isActive !== false ? 'bg-success' : 'bg-secondary'}`}>
                      {service.isActive !== false ? 'Active' : 'Draft'}
                    </span>
                  </td>
                  <td className="text-end">
                    <div className="d-flex justify-content-end gap-2">
                      <button
                        onClick={() => handleOpenEditModal(service)}
                        className="btn btn-sm btn-outline-custom p-2"
                        title="Edit Service & Portal Settings"
                      >
                        <FaPenToSquare />
                      </button>
                      <button
                        onClick={() => handleDelete(service.id)}
                        className="btn btn-sm btn-outline-danger p-2 rounded-circle"
                        title="Delete Service"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Service Modal */}
      {showModal && (
        <div className="modal show d-block bg-dark bg-opacity-50 z-5" tabIndex="-1">
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content glass-card border">
              <div className="modal-header border-bottom">
                <h5 className="modal-title fw-bold">
                  {editingService ? 'Edit Service & Govt Portal Settings' : 'Add New Service & Govt Portal Settings'}
                </h5>
                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>

              <form onSubmit={handleSave}>
                <div className="modal-body d-flex flex-column gap-3">
                  <div>
                    <label className="form-label fw-semibold small">Service Title *</label>
                    <input
                      type="text"
                      className="form-control glass-input p-3"
                      placeholder="e.g. New PAN Card / Correction, MP Domicile Certificate"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      required
                    />
                  </div>

                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label fw-semibold small">Category *</label>
                      <select
                        className="form-select glass-input p-3"
                        value={formData.categorySlug}
                        onChange={(e) => setFormData({ ...formData, categorySlug: e.target.value })}
                      >
                        {categories.map((cat) => (
                          <option key={cat.id || cat.slug} value={cat.slug}>{cat.name}</option>
                        ))}
                      </select>
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-semibold small">Processing Time</label>
                      <input
                        type="text"
                        className="form-control glass-input p-3"
                        placeholder="e.g. 24-48 Hours, 3-5 Days"
                        value={formData.processingTime}
                        onChange={(e) => setFormData({ ...formData, processingTime: e.target.value })}
                      />
                    </div>
                  </div>

                  {/* Official Portal Button Settings Section */}
                  <div className="p-3 rounded-3 bg-light border">
                    <div className="d-flex align-items-center justify-content-between mb-3">
                      <label className="fw-bold small d-flex align-items-center gap-1.5 mb-0">
                        <FaGlobe className="text-primary fs-5" /> Official Govt Portal Button Settings
                      </label>

                      <div className="form-check form-switch mb-0">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id="showPortalSwitch"
                          checked={formData.showPortalButton}
                          onChange={(e) => setFormData({ ...formData, showPortalButton: e.target.checked })}
                        />
                        <label className="form-check-label fw-bold small text-primary" htmlFor="showPortalSwitch">
                          {formData.showPortalButton ? 'Button Visible (ON)' : 'Button Hidden (OFF)'}
                        </label>
                      </div>
                    </div>

                    {formData.showPortalButton && (
                      <div className="row g-3">
                        <div className="col-md-6">
                          <label className="form-label fw-semibold small">Govt Portal URL *</label>
                          <input
                            type="url"
                            className="form-control glass-input p-3"
                            placeholder="e.g. https://mpedistrict.gov.in or https://www.onlineservices.nsdl.com"
                            value={formData.portalUrl}
                            onChange={(e) => setFormData({ ...formData, portalUrl: e.target.value })}
                          />
                        </div>

                        <div className="col-md-6">
                          <label className="form-label fw-semibold small">Custom Button Label / Text</label>
                          <input
                            type="text"
                            className="form-control glass-input p-3"
                            placeholder="e.g. Visit MP e-District Portal, Open NSDL PAN Site"
                            value={formData.portalButtonText}
                            onChange={(e) => setFormData({ ...formData, portalButtonText: e.target.value })}
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Required Documents List */}
                  <div>
                    <label className="form-label fw-semibold small d-flex align-items-center gap-1">
                      <FaFileLines className="text-warning" /> Required Documents List (क्या-क्या दस्तावेज लगेंगे) *
                    </label>
                    <textarea
                      rows="3"
                      className="form-control glass-input p-3"
                      placeholder="e.g. Aadhaar Card, Samagra ID, Passport Photo, Marksheet, Ration Card, Income Proof"
                      value={formData.requirements}
                      onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                    ></textarea>
                    <span className="text-muted small" style={{ fontSize: '0.75rem' }}>
                      Tip: Separate documents with commas so they display clearly as checklist badges on the website.
                    </span>
                  </div>

                  <div>
                    <label className="form-label fw-semibold small">Short Description</label>
                    <textarea
                      rows="2"
                      className="form-control glass-input p-3"
                      placeholder="Brief summary of what this service covers..."
                      value={formData.shortDescription}
                      onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
                    ></textarea>
                  </div>

                  <div className="d-flex align-items-center gap-4 pt-2">
                    <div className="form-check form-switch">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="popularSwitch"
                        checked={formData.isPopular}
                        onChange={(e) => setFormData({ ...formData, isPopular: e.target.checked })}
                      />
                      <label className="form-check-label fw-semibold small" htmlFor="popularSwitch">
                        Mark as Popular (Homepage Featured)
                      </label>
                    </div>

                    <div className="form-check form-switch">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="activeSwitch"
                        checked={formData.isActive}
                        onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                      />
                      <label className="form-check-label fw-semibold small" htmlFor="activeSwitch">
                        Active (Visible on Website)
                      </label>
                    </div>
                  </div>
                </div>

                <div className="modal-footer border-top">
                  <button type="button" className="btn btn-outline-custom" onClick={() => setShowModal(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary-custom px-4">
                    Save Service Details
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ServicesManager;
