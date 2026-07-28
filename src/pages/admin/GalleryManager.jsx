import React, { useState } from 'react';
import { FaPlus, FaTrash } from 'react-icons/fa6';
import { useNotification } from '../../context/NotificationContext';

const GalleryManager = () => {
  const { showToast } = useNotification();
  const [items, setItems] = useState([
    { id: 1, title: "Modern Service Desk Kiosk", category: "Center", image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=80" },
    { id: 2, title: "High-Speed Document Scanner", category: "Equipment", image: "https://images.unsplash.com/photo-1612815150350-4d436c8413f9?auto=format&fit=crop&w=800&q=80" },
  ]);

  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [category, setCategory] = useState('Center');

  const handleAdd = (e) => {
    e.preventDefault();
    if (!title || !url) return;

    setItems(prev => [...prev, { id: Date.now(), title, category, image: url }]);
    setTitle('');
    setUrl('');
    showToast('Photo added to gallery', 'success');
  };

  const handleDelete = (id) => {
    setItems(prev => prev.filter(i => i.id !== id));
    showToast('Photo deleted', 'info');
  };

  return (
    <div className="d-flex flex-column gap-4">
      <h4 className="fw-bold mb-0">Gallery Management</h4>

      <div className="row g-4">
        <div className="col-lg-4">
          <div className="admin-card">
            <h5 className="fw-bold mb-3">Upload / Add Photo</h5>
            <form onSubmit={handleAdd} className="d-flex flex-column gap-3">
              <div>
                <label className="form-label fw-semibold small">Photo Title *</label>
                <input
                  type="text"
                  className="form-control glass-input p-3"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="form-label fw-semibold small">Image URL *</label>
                <input
                  type="url"
                  className="form-control glass-input p-3"
                  placeholder="https://example.com/photo.jpg"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="form-label fw-semibold small">Category</label>
                <select
                  className="form-select glass-input p-3"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="Center">Center Kiosk</option>
                  <option value="Equipment">Equipment</option>
                  <option value="Awards">Awards & Certificates</option>
                </select>
              </div>

              <button type="submit" className="btn btn-primary-custom py-3 justify-content-center">
                <FaPlus /> Save Photo
              </button>
            </form>
          </div>
        </div>

        <div className="col-lg-8">
          <div className="row g-3">
            {items.map((item) => (
              <div key={item.id} className="col-md-6">
                <div className="admin-card overflow-hidden p-0 position-relative">
                  <img src={item.image} alt={item.title} className="w-100" style={{ height: '180px', objectFit: 'cover' }} />
                  <div className="p-3 d-flex justify-content-between align-items-center">
                    <div>
                      <h6 className="fw-bold mb-0">{item.title}</h6>
                      <span className="text-muted small">{item.category}</span>
                    </div>
                    <button onClick={() => handleDelete(item.id)} className="btn btn-sm btn-outline-danger p-2 rounded-circle">
                      <FaTrash />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GalleryManager;
