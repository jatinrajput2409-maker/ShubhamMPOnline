import React, { useState } from 'react';
import { FaFloppyDisk, FaKey, FaDatabase, FaWhatsapp, FaPhone, FaBuilding, FaClock } from 'react-icons/fa6';
import { useNotification } from '../../context/NotificationContext';
import { DEFAULT_WHATSAPP_NUMBER, DEFAULT_PHONE_NUMBER, DEFAULT_EMAIL, DEFAULT_ADDRESS, DEFAULT_HOURS } from '../../utils/constants';

const SettingsManager = () => {
  const { showToast } = useNotification();
  const [settings, setSettings] = useState({
    siteName: "Digital Service Center",
    whatsappNumber: DEFAULT_WHATSAPP_NUMBER,
    phoneNumber: DEFAULT_PHONE_NUMBER,
    email: DEFAULT_EMAIL,
    address: DEFAULT_ADDRESS,
    businessHours: DEFAULT_HOURS
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const handleSaveSettings = (e) => {
    e.preventDefault();
    showToast('Website settings saved successfully!', 'success');
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      showToast('New passwords do not match', 'error');
      return;
    }
    showToast('Admin password changed successfully', 'success');
    setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
  };

  const handleBackupDatabase = () => {
    showToast('Database backup initiated! Downloading SQL dump...', 'info');
  };

  return (
    <div className="d-flex flex-column gap-4">
      <div className="d-flex align-items-center justify-content-between">
        <div>
          <h4 className="fw-bold mb-1">Website Settings & Control</h4>
          <p className="text-muted small mb-0">Update contact info, helpline numbers, security, and backups.</p>
        </div>
      </div>

      <div className="row g-4">
        {/* Contact Info & Helpline Settings */}
        <div className="col-lg-7">
          <div className="admin-card">
            <h5 className="fw-bold mb-3 d-flex align-items-center gap-2">
              <FaWhatsapp className="text-success" />
              <span>Contact & Helpline Numbers</span>
            </h5>

            <form onSubmit={handleSaveSettings} className="d-flex flex-column gap-3">
              <div>
                <label className="form-label fw-semibold small">Portal Name</label>
                <input
                  type="text"
                  className="form-control glass-input p-3"
                  value={settings.siteName}
                  onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
                />
              </div>

              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label fw-semibold small">Business WhatsApp Helpline *</label>
                  <input
                    type="text"
                    className="form-control glass-input p-3 font-monospace text-success fw-bold"
                    value={settings.whatsappNumber}
                    onChange={(e) => setSettings({ ...settings, whatsappNumber: e.target.value })}
                    required
                  />
                  <span className="text-muted small">Target for all 1-click WhatsApp CTA buttons.</span>
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold small">Calling Phone Helpline</label>
                  <input
                    type="text"
                    className="form-control glass-input p-3 font-monospace"
                    value={settings.phoneNumber}
                    onChange={(e) => setSettings({ ...settings, phoneNumber: e.target.value })}
                  />
                </div>
              </div>

              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label fw-semibold small">Official Email</label>
                  <input
                    type="email"
                    className="form-control glass-input p-3"
                    value={settings.email}
                    onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold small">Working Hours</label>
                  <input
                    type="text"
                    className="form-control glass-input p-3"
                    value={settings.businessHours}
                    onChange={(e) => setSettings({ ...settings, businessHours: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label className="form-label fw-semibold small">Center Physical Address</label>
                <textarea
                  rows="2"
                  className="form-control glass-input p-3"
                  value={settings.address}
                  onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary-custom py-3 justify-content-center mt-2">
                <FaFloppyDisk /> Save Website Settings
              </button>
            </form>
          </div>
        </div>

        {/* Admin Password & Maintenance Tools */}
        <div className="col-lg-5">
          <div className="d-flex flex-column gap-4">
            {/* Password Change */}
            <div className="admin-card">
              <h5 className="fw-bold mb-3 d-flex align-items-center gap-2">
                <FaKey className="text-warning" />
                <span>Change Admin Password</span>
              </h5>

              <form onSubmit={handleChangePassword} className="d-flex flex-column gap-3">
                <div>
                  <label className="form-label fw-semibold small">Current Password</label>
                  <input
                    type="password"
                    className="form-control glass-input p-3"
                    value={passwordData.currentPassword}
                    onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <label className="form-label fw-semibold small">New Password</label>
                  <input
                    type="password"
                    className="form-control glass-input p-3"
                    value={passwordData.newPassword}
                    onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <label className="form-label fw-semibold small">Confirm New Password</label>
                  <input
                    type="password"
                    className="form-control glass-input p-3"
                    value={passwordData.confirmPassword}
                    onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                    required
                  />
                </div>

                <button type="submit" className="btn btn-outline-custom py-2.5 justify-content-center">
                  Update Password
                </button>
              </form>
            </div>

            {/* Database Backup Tool */}
            <div className="admin-card">
              <h5 className="fw-bold mb-2 d-flex align-items-center gap-2">
                <FaDatabase className="text-primary" />
                <span>Database Backup & Maintenance</span>
              </h5>
              <p className="text-muted small mb-3">Download a raw SQL dump file of all services, categories, and customer lead records.</p>
              <button onClick={handleBackupDatabase} className="btn btn-outline-primary w-100 py-2.5 d-flex align-items-center justify-content-center gap-2">
                <FaDatabase /> Backup MySQL Database
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsManager;
