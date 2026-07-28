import React from 'react';
import SEO from '../components/common/SEO';
import FAQSection from '../components/sections/FAQSection';
import CTASection from '../components/sections/CTASection';

const FAQ = () => {
  return (
    <>
      <SEO
        title="Help & FAQ - Digital Service Center"
        description="Frequently asked questions regarding PAN Card, MP Online Domicile, RTO forms, Scholarships, fees, and WhatsApp application procedures."
      />

      <section className="py-5 bg-card-hover border-bottom">
        <div className="container py-3 text-center max-w-2xl mx-auto">
          <span className="badge bg-warning-soft text-warning px-3 py-2 rounded-pill fw-bold mb-2">HELP & SUPPORT</span>
          <h1 className="display-5 fw-extrabold mb-3">Frequently Asked Questions</h1>
          <p className="text-muted fs-5">Everything you need to know about our services, processing times, document requirements, and security.</p>
        </div>
      </section>

      <FAQSection />

      <CTASection />
    </>
  );
};

export default FAQ;
