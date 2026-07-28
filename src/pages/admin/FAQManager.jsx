import React, { useState } from 'react';
import { FaPlus, FaTrash } from 'react-icons/fa6';
import { useNotification } from '../../context/NotificationContext';

const FAQManager = () => {
  const { showToast } = useNotification();
  const [faqs, setFaqs] = useState([
    { id: 1, question: "How do I apply for any service?", answer: "Simply browse through our services, select the service you need, and click the 'Apply via WhatsApp' button." },
    { id: 2, question: "Do I need to visit your physical center?", answer: "No! Most of our services are completed 100% online through WhatsApp document submission." }
  ]);

  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    if (!question || !answer) return;

    setFaqs(prev => [...prev, { id: Date.now(), question, answer }]);
    setQuestion('');
    setAnswer('');
    showToast('FAQ added successfully', 'success');
  };

  const handleDelete = (id) => {
    setFaqs(prev => prev.filter(f => f.id !== id));
    showToast('FAQ item deleted', 'info');
  };

  return (
    <div className="d-flex flex-column gap-4">
      <h4 className="fw-bold mb-0">FAQ Management</h4>

      <div className="row g-4">
        <div className="col-lg-5">
          <div className="admin-card">
            <h5 className="fw-bold mb-3">Add FAQ Item</h5>
            <form onSubmit={handleAdd} className="d-flex flex-column gap-3">
              <div>
                <label className="form-label fw-semibold small">Question *</label>
                <input
                  type="text"
                  className="form-control glass-input p-3"
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="form-label fw-semibold small">Answer *</label>
                <textarea
                  rows="4"
                  className="form-control glass-input p-3"
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary-custom py-3 justify-content-center">
                <FaPlus /> Add FAQ
              </button>
            </form>
          </div>
        </div>

        <div className="col-lg-7">
          <div className="d-flex flex-column gap-3">
            {faqs.map((f) => (
              <div key={f.id} className="admin-card d-flex justify-content-between align-items-start">
                <div>
                  <h6 className="fw-bold mb-2">{f.question}</h6>
                  <p className="text-muted small mb-0">{f.answer}</p>
                </div>
                <button onClick={() => handleDelete(f.id)} className="btn btn-sm btn-outline-danger p-2 rounded-circle ms-3">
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

export default FAQManager;
