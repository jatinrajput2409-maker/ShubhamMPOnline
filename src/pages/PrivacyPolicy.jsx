import React from 'react';
import SEO from '../components/common/SEO';

const PrivacyPolicy = () => {
  return (
    <>
      <SEO title="Privacy Policy - Digital Service Center" />

      <section className="py-5 bg-card-hover border-bottom">
        <div className="container py-3 text-center max-w-2xl mx-auto">
          <h1 className="display-5 fw-extrabold mb-2">Privacy Policy</h1>
          <p className="text-muted">Last Updated: July 2026</p>
        </div>
      </section>

      <section className="py-5">
        <div className="container max-w-3xl mx-auto" style={{ maxWidth: '800px' }}>
          <div className="glass-card p-4 p-md-5 border">
            <h4 className="fw-bold mb-3">1. Information We Collect</h4>
            <p className="text-muted leading-relaxed mb-4">
              Digital Service Center collects information provided directly by users when submitting inquiries or initiating service processing through WhatsApp, including name, contact phone number, and document copies necessary for government application forms.
            </p>

            <h4 className="fw-bold mb-3">2. How We Use Your Information</h4>
            <p className="text-muted leading-relaxed mb-4">
              Your details are strictly used to complete authorized digital service applications (such as PAN Card, MP Online certificates, RTO forms, or GST filings) on official government servers. We do not sell or share personal data with third-party advertisers.
            </p>

            <h4 className="fw-bold mb-3">3. Document Security & Deletion</h4>
            <p className="text-muted leading-relaxed mb-4">
              All document photos (Aadhaar, passport photos, marksheets) sent via WhatsApp are handled under strict confidentiality. Once the official application is acknowledged, temporary work copies are deleted from operator queues.
            </p>

            <h4 className="fw-bold mb-3">4. Contact & Compliance</h4>
            <p className="text-muted leading-relaxed mb-0">
              For any privacy concerns or data inquiry, please contact our support desk at contact@digitalservicecenter.in.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default PrivacyPolicy;
