import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SEO from '../../components/common/SEO';
import { motion } from 'framer-motion';
import { FaUserCheck, FaLock, FaKey, FaShieldHalved } from 'react-icons/fa6';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import { APP_NAME } from '../../utils/constants';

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

            <form onSubmit={handleLogin}>
              <div className="mb-3">
                <label className="form-label small fw-bold">Username</label>
                <div className="input-group">
                  <span className="input-group-text bg-light border-end-0">
                    <FaUserCheck className="text-muted" />
                  </span>
                  <input
                    type="text"
                    className="form-control border-start-0 ps-0 bg-light"
                    placeholder="Enter admin username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="mb-4">
                <label className="form-label small fw-bold">Password</label>
                <div className="input-group">
                  <span className="input-group-text bg-light border-end-0">
                    <FaLock className="text-muted" />
                  </span>
                  <input
                    type="password"
                    className="form-control border-start-0 ps-0 bg-light"
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary-custom w-100 py-2.5 justify-content-center fw-bold"
              >
                {loading ? (
                  <span>Logging in...</span>
                ) : (
                  <>
                    <FaKey /> Log In to Admin Panel
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default AdminLogin;
