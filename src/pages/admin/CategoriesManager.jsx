import React, { useState } from 'react';
import { FaPlus, FaPenToSquare, FaTrash, FaFolder } from 'react-icons/fa6';
import { CATEGORIES_LIST } from '../../utils/constants';
import { useNotification } from '../../context/NotificationContext';

const CategoriesManager = () => {
  const { showToast } = useNotification();
  const [categories, setCategories] = useState(CATEGORIES_LIST);
  const [newCatName, setNewCatName] = useState('');

  const handleAddCategory = (e) => {
    e.preventDefault();
    if (!newCatName.trim()) return;

    const newSlug = newCatName.toLowerCase().replace(/\s+/g, '-');
    const newCat = {
      id: Date.now(),
      name: newCatName,
      slug: newSlug,
      icon: "FaFolder"
    };

    setCategories(prev => [...prev, newCat]);
    setNewCatName('');
    showToast('Category added successfully', 'success');
  };

  const handleDeleteCategory = (id) => {
    if (window.confirm('Delete this category?')) {
      setCategories(prev => prev.filter(c => c.id !== id));
      showToast('Category removed', 'info');
    }
  };

  return (
    <div className="d-flex flex-column gap-4">
      <div className="d-flex align-items-center justify-content-between">
        <div>
          <h4 className="fw-bold mb-1">Categories Management</h4>
          <p className="text-muted small mb-0">Organize digital services under high-level categories.</p>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-4">
          <div className="admin-card">
            <h5 className="fw-bold mb-3">Add New Category</h5>
            <form onSubmit={handleAddCategory} className="d-flex flex-column gap-3">
              <div>
                <label className="form-label fw-semibold small">Category Name *</label>
                <input
                  type="text"
                  className="form-control glass-input p-3"
                  placeholder="e.g. Pension & Ayushman"
                  value={newCatName}
                  onChange={(e) => setNewCatName(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary-custom py-3 justify-content-center">
                <FaPlus /> Add Category
              </button>
            </form>
          </div>
        </div>

        <div className="col-lg-8">
          <div className="admin-card">
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead>
                  <tr className="text-muted small text-uppercase">
                    <th>Category Name</th>
                    <th>Slug Identifier</th>
                    <th className="text-end">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {categories.map((cat) => (
                    <tr key={cat.id || cat.slug}>
                      <td className="fw-bold d-flex align-items-center gap-2">
                        <FaFolder className="text-primary" />
                        <span>{cat.name}</span>
                      </td>
                      <td className="text-muted font-monospace small">{cat.slug}</td>
                      <td className="text-end">
                        <button
                          onClick={() => handleDeleteCategory(cat.id)}
                          className="btn btn-sm btn-outline-danger p-2 rounded-circle"
                        >
                          <FaTrash />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoriesManager;
