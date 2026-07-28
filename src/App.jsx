import React, { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import AdminLayout from './components/layout/AdminLayout';
import ProtectedRoute from './components/common/ProtectedRoute';

// Lazy loading public pages
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const ServiceDetail = lazy(() => import('./pages/ServiceDetail'));
const Gallery = lazy(() => import('./pages/Gallery'));
const FAQ = lazy(() => import('./pages/FAQ'));
const Contact = lazy(() => import('./pages/Contact'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const Terms = lazy(() => import('./pages/Terms'));
const AdminLogin = lazy(() => import('./pages/admin/AdminLogin'));

// Lazy loading admin panel pages
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const ServicesManager = lazy(() => import('./pages/admin/ServicesManager'));
const CategoriesManager = lazy(() => import('./pages/admin/CategoriesManager'));
const VacanciesManager = lazy(() => import('./pages/admin/VacanciesManager'));
const LeadsManager = lazy(() => import('./pages/admin/LeadsManager'));
const TestimonialsManager = lazy(() => import('./pages/admin/TestimonialsManager'));
const GalleryManager = lazy(() => import('./pages/admin/GalleryManager'));
const FAQManager = lazy(() => import('./pages/admin/FAQManager'));
const SettingsManager = lazy(() => import('./pages/admin/SettingsManager'));

const PageLoader = () => (
  <div className="min-vh-100 d-flex align-items-center justify-content-center bg-main">
    <div className="text-center">
      <div className="spinner-border text-primary mb-3" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
      <h6 className="fw-bold text-muted">Loading Digital Service Center...</h6>
    </div>
  </div>
);

function App() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* Public Citizen Portal Routes */}
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="service/:slug" element={<ServiceDetail />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="faq" element={<FAQ />} />
          <Route path="contact" element={<Contact />} />
          <Route path="privacy" element={<PrivacyPolicy />} />
          <Route path="terms" element={<Terms />} />
        </Route>

        {/* Admin Login Route */}
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* Protected Admin Workspace Routes */}
        <Route path="/admin" element={<ProtectedRoute />}>
          <Route element={<AdminLayout />}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="services" element={<ServicesManager />} />
            <Route path="categories" element={<CategoriesManager />} />
            <Route path="vacancies" element={<VacanciesManager />} />
            <Route path="leads" element={<LeadsManager />} />
            <Route path="testimonials" element={<TestimonialsManager />} />
            <Route path="gallery" element={<GalleryManager />} />
            <Route path="faqs" element={<FAQManager />} />
            <Route path="settings" element={<SettingsManager />} />
          </Route>
        </Route>

        {/* Catch All Redirect */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}

export default App;
