import React from 'react';
import SEO from '../components/common/SEO';

const Terms = () => {
  return (
    <>
      <SEO title="Terms & Conditions - Digital Service Center" />

      <section className="py-5 bg-card-hover border-bottom">
        <div className="container py-3 text-center max-w-2xl mx-auto">
          <h1 className="display-5 fw-extrabold mb-2">Terms & Conditions</h1>
          <p className="text-muted">Last Updated: July 2026</p>
        </div>
      </section>

      <section className="py-5">
        <div className="container max-w-3xl mx-auto" style={{ maxWidth: '800px' }}>
          <div className="glass-card p-4 p-md-5 border">
            <h4 className="fw-bold mb-3">1. Service Scope</h4>
            <p className="text-muted leading-relaxed mb-4">
              Digital Service Center acts as an authorized digital kiosk and facilitator assisting citizens with online form submissions, document e-verification, and guidance. Approval or rejection of certificates rests solely with the respective government departments.
            </p>

            <h4 className="fw-bold mb-3">2. Accuracy of Information</h4>
            <p className="text-muted leading-relaxed mb-4">
              Users are responsible for ensuring that all details and documents provided over WhatsApp are accurate and genuine. Digital Service Center is not liable for form rejections resulting from forged or false credentials submitted by the user.
            </p>

            <h4 className="fw-bold mb-3">3. WhatsApp Communication</h4>
            <p className="text-muted leading-relaxed mb-4">
              By clicking Apply or Get Started, you consent to receive communication and status updates via WhatsApp regarding your service request.
            </p>

            <h4 className="fw-bold mb-3">4. Fee Structure</h4>
            <p className="text-muted leading-relaxed mb-0">
              Service fees comprise official government portal charges plus a transparent digital operator processing charge communicated prior to final submission.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default Terms;
