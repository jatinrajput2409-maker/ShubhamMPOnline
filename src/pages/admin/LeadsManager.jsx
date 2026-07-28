import React, { useState } from 'react';
import { FaWhatsapp, FaPhone, FaCircleCheck, FaTrash, FaFilter } from 'react-icons/fa6';
import { openWhatsApp } from '../../utils/whatsapp';
import { formatDate } from '../../utils/formatters';
import { useNotification } from '../../context/NotificationContext';

const LeadsManager = () => {
  const { showToast } = useNotification();
  const [leads, setLeads] = useState([
    { id: 1, fullName: "Rajesh Parmar", phone: "9876543210", email: "rajesh@gmail.com", serviceName: "PAN Card Service", message: "Need correction in father name & date of birth", status: "PENDING", createdAt: new Date().toISOString() },
    { id: 2, fullName: "Sunita Vyas", phone: "9826012345", email: "sunita@yahoo.com", serviceName: "MP Domicile Certificate", message: "Need Mool niwas for college admission", status: "CONTACTED", createdAt: new Date().toISOString() },
    { id: 3, fullName: "Amitabh Chouhan", phone: "9981098765", email: "amitabh@gmail.com", serviceName: "RTO Driving License", message: "Learning license slot booking", status: "RESOLVED", createdAt: new Date().toISOString() },
  ]);

  const [filterStatus, setFilterStatus] = useState('ALL');

  const filteredLeads = filterStatus === 'ALL' ? leads : leads.filter(l => l.status === filterStatus);

  const updateStatus = (id, newStatus) => {
    setLeads(prev => prev.map(l => l.id === id ? { ...l, status: newStatus } : l));
    showToast(`Lead status updated to ${newStatus}`, 'success');
  };

  const deleteLead = (id) => {
    if (window.confirm('Delete lead record?')) {
      setLeads(prev => prev.filter(l => l.id !== id));
      showToast('Lead record removed', 'info');
    }
  };

  return (
    <div className="d-flex flex-column gap-4">
      <div className="d-flex align-items-center justify-content-between">
        <div>
          <h4 className="fw-bold mb-1">Customer Leads & WhatsApp Inquiries</h4>
          <p className="text-muted small mb-0">Track and respond to incoming citizen service inquiries.</p>
        </div>
        <div className="d-flex align-items-center gap-2">
          <FaFilter className="text-muted" />
          <select
            className="form-select glass-input py-1.5 px-3"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="ALL">All Statuses</option>
            <option value="PENDING">Pending</option>
            <option value="CONTACTED">Contacted</option>
            <option value="RESOLVED">Resolved</option>
          </select>
        </div>
      </div>

      <div className="admin-card">
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead>
              <tr className="text-muted small text-uppercase">
                <th>Citizen Details</th>
                <th>Requested Service</th>
                <th>Message / Requirement</th>
                <th>Status</th>
                <th>Date</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredLeads.map((lead) => (
                <tr key={lead.id}>
                  <td>
                    <h6 className="fw-bold mb-0">{lead.fullName}</h6>
                    <a href={`tel:${lead.phone}`} className="text-success small text-decoration-none font-monospace fw-semibold d-block">
                      <FaPhone className="me-1" /> {lead.phone}
                    </a>
                  </td>
                  <td>
                    <span className="badge bg-primary-soft text-primary rounded-pill px-3 py-1">
                      {lead.serviceName}
                    </span>
                  </td>
                  <td className="text-muted small max-w-xs">{lead.message || 'No message provided'}</td>
                  <td>
                    <select
                      className={`form-select form-select-sm rounded-pill fw-semibold ${
                        lead.status === 'RESOLVED' ? 'bg-success text-white' :
                        lead.status === 'CONTACTED' ? 'bg-info text-white' : 'bg-warning text-dark'
                      }`}
                      value={lead.status}
                      onChange={(e) => updateStatus(lead.id, e.target.value)}
                    >
                      <option value="PENDING">PENDING</option>
                      <option value="CONTACTED">CONTACTED</option>
                      <option value="RESOLVED">RESOLVED</option>
                    </select>
                  </td>
                  <td className="text-muted small">{formatDate(lead.createdAt)}</td>
                  <td className="text-end">
                    <div className="d-flex justify-content-end gap-2">
                      <button
                        onClick={() => openWhatsApp(`Follow up regarding ${lead.serviceName}`, lead.phone)}
                        className="btn btn-sm btn-whatsapp-custom p-2 rounded-circle"
                        title="Chat on WhatsApp"
                      >
                        <FaWhatsapp />
                      </button>
                      <button
                        onClick={() => deleteLead(lead.id)}
                        className="btn btn-sm btn-outline-danger p-2 rounded-circle"
                        title="Delete Lead"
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
    </div>
  );
};

export default LeadsManager;
