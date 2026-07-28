import React, { useState } from 'react';
import { FaPlus, FaTrash, FaStar } from 'react-icons/fa6';
import { useNotification } from '../../context/NotificationContext';

const TestimonialsManager = () => {
  const { showToast } = useNotification();
  const [list, setList] = useState([
    { id: 1, clientName: "Rahul Sharma", clientTitle: "Business Owner, Bhopal", comment: "Super fast PAN Card correction service! I sent my documents on WhatsApp and got my corrected e-PAN in just 2 days.", rating: 5 },
    { id: 2, clientName: "Pooja Verma", clientTitle: "College Student, Indore", comment: "Applied for MP Medhavi Scholarship form through them. Received scholarship credit smoothly!", rating: 5 }
  ]);

  const [name, setName] = useState('');
  const [title, setTitle] = useState('');
  const [comment, setComment] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    if (!name || !comment) return;

    setList(prev => [...prev, { id: Date.now(), clientName: name, clientTitle: title || 'Verified Citizen', comment, rating: 5 }]);
    setName('');
    setTitle('');
    setComment('');
    showToast('Testimonial added to homepage', 'success');
  };

  const handleDelete = (id) => {
    setList(prev => prev.filter(t => t.id !== id));
    showToast('Testimonial removed', 'info');
  };

  return (
    <div className="d-flex flex-column gap-4">
      <h4 className="fw-bold mb-0">Testimonials Management</h4>

      <div className="row g-4">
        <div className="col-lg-5">
          <div className="admin-card">
            <h5 className="fw-bold mb-3">Add Customer Review</h5>
            <form onSubmit={handleAdd} className="d-flex flex-column gap-3">
              <div>
                <label className="form-label fw-semibold small">Client Name *</label>
                <input
                  type="text"
                  className="form-control glass-input p-3"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="form-label fw-semibold small">Location / Designation</label>
                <input
                  type="text"
                  className="form-control glass-input p-3"
                  placeholder="e.g. Student, Bhopal"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>
              <div>
                <label className="form-label fw-semibold small">Comment / Review *</label>
                <textarea
                  rows="3"
                  className="form-control glass-input p-3"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  required
                ></textarea>
              </div>
              <button type="submit" className="btn btn-primary-custom py-3 justify-content-center">
                <FaPlus /> Add Testimonial
              </button>
            </form>
          </div>
        </div>

        <div className="col-lg-7">
          <div className="d-flex flex-column gap-3">
            {list.map((t) => (
              <div key={t.id} className="admin-card d-flex justify-content-between align-items-start">
                <div>
                  <div className="d-flex text-warning gap-1 mb-2">
                    {Array.from({ length: t.rating }).map((_, i) => <FaStar key={i} />)}
                  </div>
                  <p className="fst-italic text-muted mb-2">"{t.comment}"</p>
                  <h6 className="fw-bold mb-0">{t.clientName}</h6>
                  <span className="text-muted small">{t.clientTitle}</span>
                </div>
                <button onClick={() => handleDelete(t.id)} className="btn btn-sm btn-outline-danger p-2 rounded-circle">
                  <FaTrash />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialsManager;
