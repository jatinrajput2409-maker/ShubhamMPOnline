import React, { useState, useEffect } from 'react';
import { FaPlus, FaPenToSquare, FaTrash, FaBullhorn, FaCalendarDays, FaBriefcase } from 'react-icons/fa6';
import { vacancyApi } from '../../services/api';
import { useNotification } from '../../context/NotificationContext';

const DEFAULT_ADMIN_VACANCIES = [
  { id: 1, title: "MP Police Constable Recruitment 2026", department: "MP Police Dept", totalPosts: "7,500 Posts", lastDate: "15 Aug 2026", icon: "👮", isNew: true, isActive: true },
  { id: 2, title: "MP Patwari & Revenue Inspector Form", department: "Revenue Dept MP", totalPosts: "3,200 Posts", lastDate: "20 Aug 2026", icon: "📜", isNew: true, isActive: true },
  { id: 3, title: "SSC CGL Online Form Fill 2026", department: "Staff Selection Comm.", totalPosts: "14,000 Posts", lastDate: "28 Aug 2026", icon: "💼", isNew: true, isActive: true },
  { id: 4, title: "MP Middle School Teacher Eligibility (TET)", department: "MP Education Dept", totalPosts: "8,400 Posts", lastDate: "05 Sep 2026", icon: "🎓", isNew: true, isActive: true },
];

const VacanciesManager = () => {
  const { showToast } = useNotification();
  const [vacancies, setVacancies] = useState(DEFAULT_ADMIN_VACANCIES);
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    department: '',
    totalPosts: '',
    lastDate: '',
    icon: '📢',
    isNew: true,
    isActive: true
  });

  useEffect(() => {
    vacancyApi.getAdminAll()
      .then(res => {
        if (res.data && res.data.length > 0) setVacancies(res.data);
      })
      .catch(() => console.log('Using initial fallback vacancies state'));
  }, []);

  const handleOpenAdd = () => {
    setEditingItem(null);
    setFormData({
      title: '',
      department: '',
      totalPosts: '1,000+ Posts',
      lastDate: '30 Aug 2026',
      icon: '📢',
      isNew: true,
      isActive: true
    });
    setShowModal(true);
  };

  const handleOpenEdit = (v) => {
    setEditingItem(v);
    setFormData({
      title: v.title,
      department: v.department || '',
      totalPosts: v.totalPosts || '',
      lastDate: v.lastDate || '',
      icon: v.icon || '📢',
      isNew: v.isNew !== false,
      isActive: v.isActive !== false
    });
    setShowModal(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!formData.title) {
      showToast('Please enter vacancy title', 'error');
      return;
    }

    if (editingItem) {
      vacancyApi.update(editingItem.id, formData)
        .catch(() => {})
        .finally(() => {
          setVacancies(prev => prev.map(item => item.id === editingItem.id ? { ...item, ...formData } : item));
          showToast('Job Vacancy updated', 'success');
          setShowModal(false);
        });
    } else {
      const newItem = { id: Date.now(), ...formData };
      vacancyApi.create(newItem)
        .catch(() => {})
        .finally(() => {
          setVacancies(prev => [newItem, ...prev]);
          showToast('New Job Vacancy added to homepage quick launch', 'success');
          setShowModal(false);
        });
    }
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this vacancy alert?')) {
      vacancyApi.delete(id)
        .catch(() => {})
        .finally(() => {
          setVacancies(prev => prev.filter(v => v.id !== id));
          showToast('Vacancy deleted', 'info');
        });
    }
  };

  return (
    <div className="d-flex flex-column gap-4">
      <div className="d-flex align-items-center justify-content-between">
        <div>
          <h4 className="fw-bold mb-1">Job Vacancies & Recruitment Manager</h4>
          <p className="text-muted small mb-0">Manage job alerts displayed on Homepage Hero Quick Launch.</p>
        </div>
        <button onClick={handleOpenAdd} className="btn btn-primary-custom">
          <FaPlus /> Add New Vacancy Alert
        </button>
      </div>

      <div className="admin-card">
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead>
              <tr className="text-muted small text-uppercase">
                <th>Vacancy Title</th>
                <th>Department</th>
                <th>Total Posts</th>
                <th>Last Date</th>
                <th>Status</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {vacancies.map((v) => (
                <tr key={v.id}>
                  <td className="fw-bold text-dark-mode-white">
                    <span className="me-2 fs-5">{v.icon || "📢"}</span>
                    {v.title}
                  </td>
                  <td>
                    <span className="badge bg-card-hover text-dark-mode-white border">
                      {v.department || 'Govt Dept'}
                    </span>
                  </td>
                  <td>
                    <span className="badge bg-primary-soft text-primary rounded-pill px-3 py-1">
                      {v.totalPosts}
                    </span>
                  </td>
                  <td className="text-muted small">
                    <FaCalendarDays className="text-warning me-1" /> {v.lastDate}
                  </td>
                  <td>
                    <span className={`badge rounded-pill ${v.isActive ? 'bg-success' : 'bg-secondary'}`}>
                      {v.isActive ? 'Active' : 'Hidden'}
                    </span>
                  </td>
                  <td className="text-end">
                    <div className="d-flex justify-content-end gap-2">
                      <button
                        onClick={() => handleOpenEdit(v)}
                        className="btn btn-sm btn-outline-custom p-2"
                        title="Edit Vacancy"
                      >
                        <FaPenToSquare />
                      </button>
                      <button
                        onClick={() => handleDelete(v.id)}
                        className="btn btn-sm btn-outline-danger p-2 rounded-circle"
                        title="Delete Vacancy"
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

      {/* Add / Edit Vacancy Modal */}
      {showModal && (
        <div className="modal show d-block bg-dark bg-opacity-50 z-5" tabIndex="-1">
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content glass-card border">
              <div className="modal-header border-bottom">
                <h5 className="modal-title fw-bold">
                  {editingItem ? 'Edit Job Vacancy Alert' : 'Add New Job Vacancy Alert'}
                </h5>
                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>

              <form onSubmit={handleSave}>
                <div className="modal-body d-flex flex-column gap-3">
                  <div>
                    <label className="form-label fw-semibold small">Job Vacancy Title *</label>
                    <input
                      type="text"
                      className="form-control glass-input p-3"
                      placeholder="e.g. MP Police Constable Recruitment 2026"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      required
                    />
                  </div>

                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label fw-semibold small">Department / Organization</label>
                      <input
                        type="text"
                        className="form-control glass-input p-3"
                        placeholder="e.g. MP Police Dept / Revenue Dept"
                        value={formData.department}
                        onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-semibold small">Total Posts / Vacancies</label>
                      <input
                        type="text"
                        className="form-control glass-input p-3"
                        placeholder="e.g. 7,500 Posts"
                        value={formData.totalPosts}
                        onChange={(e) => setFormData({ ...formData, totalPosts: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label fw-semibold small">Last Date to Apply</label>
                      <input
                        type="text"
                        className="form-control glass-input p-3"
                        placeholder="e.g. 15 Aug 2026"
                        value={formData.lastDate}
                        onChange={(e) => setFormData({ ...formData, lastDate: e.target.value })}
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label fw-semibold small">Icon (Emoji / Character)</label>
                      <input
                        type="text"
                        className="form-control glass-input p-3"
                        placeholder="e.g. 👮, 📜, 💼, 🎓"
                        value={formData.icon}
                        onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="d-flex align-items-center gap-4 pt-2">
                    <div className="form-check form-switch">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id="newSwitch"
                        checked={formData.isNew}
                        onChange={(e) => setFormData({ ...formData, isNew: e.target.checked })}
                      />
                      <label className="form-check-label fw-semibold small" htmlFor="newSwitch">
                        Show 'NEW' Alert Badge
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
                        Active (Visible on Homepage)
                      </label>
                    </div>
                  </div>
                </div>

                <div className="modal-footer border-top">
                  <button type="button" className="btn btn-outline-custom" onClick={() => setShowModal(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary-custom px-4">
                    Save Vacancy Alert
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

export default VacanciesManager;
