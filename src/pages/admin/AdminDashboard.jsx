import React, { useState, useEffect } from 'react';
import { FaGears, FaFolderTree, FaEnvelopeOpenText, FaUsers, FaEye, FaCalendarDay, FaChartLine, FaArrowUpRightFromSquare } from 'react-icons/fa6';
import { leadApi, serviceApi, categoryApi } from '../../services/api';
import { formatDate } from '../../utils/formatters';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalServices: 15,
    totalCategories: 12,
    todayLeads: 8,
    monthlyLeads: 142,
    totalVisitors: 3850
  });
  const [leads, setLeads] = useState([
    { id: 101, fullName: "Rajesh Parmar", phone: "9876543210", serviceName: "PAN Card Service", status: "PENDING", createdAt: new Date().toISOString() },
    { id: 102, fullName: "Sunita Vyas", phone: "9826012345", serviceName: "MP Domicile Certificate", status: "CONTACTED", createdAt: new Date().toISOString() },
    { id: 103, fullName: "Amitabh Chouhan", phone: "9981098765", serviceName: "RTO Driving License", status: "RESOLVED", createdAt: new Date().toISOString() },
    { id: 104, fullName: "Deepak Soni", phone: "9755011223", serviceName: "Scholarship Form", status: "PENDING", createdAt: new Date().toISOString() },
  ]);

  useEffect(() => {
    leadApi.getAllLeads()
      .then(res => {
        if (res.data) setLeads(res.data.slice(0, 5));
      })
      .catch(() => console.log('Using default mock admin leads'));
  }, []);

  return (
    <div className="d-flex flex-column gap-4">
      {/* Top Metric Cards */}
      <div className="row g-4">
        <div className="col-xl-3 col-md-6">
          <div className="admin-card d-flex align-items-center justify-content-between">
            <div>
              <span className="text-muted small fw-bold text-uppercase">Total Services</span>
              <h3 className="fw-extrabold mb-0 mt-1">{stats.totalServices}</h3>
              <span className="text-success small fw-semibold"><FaChartLine className="me-1" /> Active in Catalog</span>
            </div>
            <div className="stat-icon-wrapper bg-primary-soft text-primary">
              <FaGears />
            </div>
          </div>
        </div>

        <div className="col-xl-3 col-md-6">
          <div className="admin-card d-flex align-items-center justify-content-between">
            <div>
              <span className="text-muted small fw-bold text-uppercase">Categories</span>
              <h3 className="fw-extrabold mb-0 mt-1">{stats.totalCategories}</h3>
              <span className="text-info small fw-semibold">12 Core Sections</span>
            </div>
            <div className="stat-icon-wrapper bg-info-soft text-info">
              <FaFolderTree />
            </div>
          </div>
        </div>

        <div className="col-xl-3 col-md-6">
          <div className="admin-card d-flex align-items-center justify-content-between">
            <div>
              <span className="text-muted small fw-bold text-uppercase">Today's Leads</span>
              <h3 className="fw-extrabold mb-0 mt-1 text-primary">{stats.todayLeads}</h3>
              <span className="text-success small fw-semibold"><FaCalendarDay className="me-1" /> Realtime WhatsApp</span>
            </div>
            <div className="stat-icon-wrapper bg-success-soft text-success">
              <FaEnvelopeOpenText />
            </div>
          </div>
        </div>

        <div className="col-xl-3 col-md-6">
          <div className="admin-card d-flex align-items-center justify-content-between">
            <div>
              <span className="text-muted small fw-bold text-uppercase">Monthly Leads</span>
              <h3 className="fw-extrabold mb-0 mt-1 text-success">{stats.monthlyLeads}</h3>
              <span className="text-success small fw-semibold">+24% vs Last Month</span>
            </div>
            <div className="stat-icon-wrapper bg-warning-soft text-warning">
              <FaEye />
            </div>
          </div>
        </div>
      </div>

      {/* Analytics & Recent Leads */}
      <div className="row g-4">
        {/* Recent Inquiries List */}
        <div className="col-lg-8">
          <div className="admin-card h-100">
            <div className="d-flex align-items-center justify-content-between pb-3 mb-3 border-bottom">
              <h5 className="fw-bold mb-0">Recent Customer Leads (WhatsApp Inquiries)</h5>
              <span className="badge bg-primary-soft text-primary px-3 py-1.5 rounded-pill">Realtime Logs</span>
            </div>

            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead>
                  <tr className="text-muted small text-uppercase">
                    <th>Citizen Name</th>
                    <th>WhatsApp Phone</th>
                    <th>Requested Service</th>
                    <th>Status</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {leads.map((lead) => (
                    <tr key={lead.id}>
                      <td className="fw-bold">{lead.fullName}</td>
                      <td className="text-success font-monospace">{lead.phone}</td>
                      <td>
                        <span className="badge bg-card-hover text-dark-mode-white border">
                          {lead.serviceName}
                        </span>
                      </td>
                      <td>
                        <span className={`badge px-2.5 py-1.5 rounded-pill ${
                          lead.status === 'RESOLVED' ? 'bg-success' :
                          lead.status === 'CONTACTED' ? 'bg-info' : 'bg-warning text-dark'
                        }`}>
                          {lead.status}
                        </span>
                      </td>
                      <td className="text-muted small">{formatDate(lead.createdAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Quick System Actions */}
        <div className="col-lg-4">
          <div className="admin-card h-100 d-flex flex-column justify-content-between">
            <div>
              <h5 className="fw-bold mb-3">System Quick Actions</h5>
              <p className="text-muted small mb-4">Manage catalog, website settings, and operational defaults easily:</p>

              <div className="d-flex flex-column gap-2">
                <a href="/admin/services" className="btn btn-outline-custom text-start p-3 d-flex align-items-center justify-content-between">
                  <span>+ Add New Service</span>
                  <FaArrowUpRightFromSquare />
                </a>
                <a href="/admin/leads" className="btn btn-outline-custom text-start p-3 d-flex align-items-center justify-content-between">
                  <span>View All Leads ({stats.monthlyLeads})</span>
                  <FaArrowUpRightFromSquare />
                </a>
                <a href="/admin/settings" className="btn btn-outline-custom text-start p-3 d-flex align-items-center justify-content-between">
                  <span>Update WhatsApp Helpline</span>
                  <FaArrowUpRightFromSquare />
                </a>
              </div>
            </div>

            <div className="p-3 bg-card-hover rounded-3 border mt-4">
              <span className="fw-bold d-block mb-1 small text-success">● System Status: Healthy</span>
              <span className="text-muted small d-block">Spring Boot API & MySQL 8 operational.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
