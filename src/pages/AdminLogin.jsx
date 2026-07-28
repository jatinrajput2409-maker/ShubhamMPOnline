import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SEO from '../components/common/SEO';
import { motion } from 'framer-motion';
import { FaUserCheck, FaLock, FaKey, FaShieldHalved } from 'react-icons/fa6';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import { APP_NAME } from '../utils/constants';

const AdminLogin = () => {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin123');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const { showToast } = useNotification();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const success = await login(username, password);
      if (success) {
        showToast('Login successful! Welcome to Admin Panel', 'success');
        navigate('/admin/dashboard');
      } else {
        showToast('Invalid username or password', 'error');
      }
    } catch (err) {
      showToast(err.message || 'Login failed. Check credentials.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SEO title="Admin Login - Control Panel" />

      <div className="min-vh-100 d-flex align-items-center justify-content-center py-5 bg-main position-relative">
        <div
          className="position-absolute top-50 start-50 translate-middle rounded-circle pointer-events-none opacity-20 blur-3xl"
          style={{ width: '500px', height: '500px', background: 'radial-gradient(circle, #2563EB 0%, transparent 70%)' }}
        ></div>

        <div className="container" style={{ maxWidth: '440px' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="glass-card p-4 p-md-5 border shadow-lg"
          >
            <div className="text-center mb-4">
              <div className="gradient-bg text-white rounded-4 p-3 d-inline-flex mb-3 shadow">
                <FaShieldHalved className="fs-2" />
              </div>
              <h3 className="fw-bold mb-1">{APP_NAME}</h3>
              <p className="text-muted small">Super Admin Login Portal</p>
            </div>

            <form onSubmit={handleLogin} className="d-flex flex-column gap-3">
              <div>
                <label className="form-label fw-semibold small">Username</label>
                <div className="input-group">
                  <span className="input-group-text bg-card border-end-0 text-muted"><FaUserCheck /></span>
                  <input
                    type="text"
                    className="form-control border-start-0 glass-input p-3"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="form-label fw-semibold small">Password</label>
                <div className="input-group">
                  <span className="input-group-text bg-card border-end-0 text-muted"><FaKey /></span>
                  <input
                    type="password"
                    className="form-control border-start-0 glass-input p-3"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="p-3 bg-primary-soft rounded-3 small text-primary mb-2">
                <strong>Demo Credentials:</strong><br />
                Username: <code>admin</code><br />
                Password: <code>admin123</code>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary-custom py-3 fs-5 justify-content-center shadow w-100"
              >
                <span>{loading ? 'Authenticating...' : 'Sign In to Admin Panel'}</span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default AdminLogin;
