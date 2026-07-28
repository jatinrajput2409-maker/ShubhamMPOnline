import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import SEO from '../components/common/SEO';
import { motion } from 'framer-motion';
import { FaWhatsapp, FaClock, FaCheckDouble, FaFileCircleCheck, FaArrowLeft, FaShieldHalved, FaShareNodes, FaGlobe, FaUpRightFromSquare } from 'react-icons/fa6';
import { serviceApi } from '../services/api';
import { openWhatsApp } from '../utils/whatsapp';
import { getServiceSchema } from '../utils/seo';

const MOCK_SERVICE_DETAILS = {
  "pan-card-service": {
    title: "New PAN Card / Correction",
    categoryName: "PAN Card",
    processingTime: "24-48 Hours e-PAN / 7 Days Physical",
    shortDescription: "Official NSDL/UTIITSL physical & e-PAN Card application within 24 hours. Full support for name, DOB, photo & father name correction.",
    fullDescription: "Applying for a new PAN card or correcting existing details is fast and effortless with our digital kiosk. We process applications through official Income Tax NSDL/UTIITSL servers. You receive a digitally signed e-PAN directly on WhatsApp & Email within 24-48 hours, followed by the physical plastic card dispatched to your doorstep.",
    requirements: [
      "Aadhaar Card (Linked with active mobile number for e-KYC)",
      "Passport Size Digital Photograph (White background)",
      "Digital Signature / Thumb Impression photo",
      "For Correction: Marriage Certificate or Gazetted Officer affidavit (if name change)"
    ],
    procedure: [
      "Click 'Apply via WhatsApp' below to initiate chat",
      "Send clear photos of your Aadhaar card and photo",
      "Our operator fills the official form and verifies details",
      "Pay nominal fee and receive official acknowledgment slip",
      "Receive e-PAN PDF within 24-48 hours on WhatsApp!"
    ]
  },
  "mp-domicile-income-certificate": {
    title: "MP Domicile & Income Certificate",
    categoryName: "MP Online",
    processingTime: "3-5 Working Days",
    shortDescription: "Official MP e-District Mool Niwas & Aay Praman Patra application with digital signature.",
    fullDescription: "Domicile (Mool Niwas Praman Patra) and Income (Aay Praman Patra) certificates are essential documents required for MP government job applications, college admissions, and scholarship schemes. We submit applications directly on the MP e-District official portal.",
    requirements: [
      "Aadhaar Card copy",
      "Samagra ID (Family & Member ID)",
      "Self-Declaration Form (Swayam Ghoshna Patra)",
      "Electricity Bill or Ration Card copy",
      "Passport size photo"
    ],
    procedure: [
      "Click WhatsApp apply button below",
      "Send photos of Aadhaar, Samagra ID & photo",
      "Operator submits e-District application & gives RS-Number",
      "Download digitally signed certificate in 3-5 days"
    ]
  }
};

const ServiceDetail = () => {
  const { slug } = useParams();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    serviceApi.getServiceBySlug(slug)
      .then(res => {
        if (res.data) setService(res.data);
        else setService(MOCK_SERVICE_DETAILS[slug] || null);
      })
      .catch(() => {
        setService(MOCK_SERVICE_DETAILS[slug] || {
          title: slug.replace(/-/g, ' ').toUpperCase(),
          categoryName: "Digital Service",
          processingTime: "1-3 Working Days",
          shortDescription: "Complete online digital form filling and document submission assistance for citizens.",
          fullDescription: "Our digital service center provides end-to-end guidance and official submission for this service. Avoid mistakes, rejections, and long queues by sharing your documents with our operators on WhatsApp.",
          requirements: ["Aadhaar Card", "Passport Photo", "Active Mobile Number", "Relevant Marksheet / Supporting Doc"],
          procedure: ["Click WhatsApp Apply button", "Share document photos", "Receive acknowledgment slip"]
        });
      })
      .finally(() => setLoading(false));
  }, [slug]);

  if (!service) {
    return (
      <div className="container py-5 text-center">
        <h2>Service Not Found</h2>
        <Link to="/services" className="btn btn-primary-custom mt-3">Back to Services</Link>
      </div>
    );
  }

  const reqList = Array.isArray(service.requirements)
    ? service.requirements
    : typeof service.requirements === 'string' && service.requirements.trim()
      ? service.requirements.split(',').map(r => r.trim()).filter(Boolean)
      : ["Aadhaar Card copy", "Passport Size Photograph", "Active Mobile Number", "Relevant Marksheet / Certificate"];

  return (
    <>
      <SEO
        title={`${service.title} - Online Application Assistance`}
        description={service.shortDescription}
        schema={getServiceSchema(service)}
      />

      <section className="py-5 bg-card-hover border-bottom">
        <div className="container">
          <Link to="/services" className="btn btn-outline-custom mb-4 d-inline-flex align-items-center gap-2">
            <FaArrowLeft /> Back to All Services
          </Link>

          <div className="row g-4 align-items-center">
            <div className="col-lg-8">
              <span className="badge bg-primary-soft text-primary px-3 py-1.5 rounded-pill fw-bold mb-2">
                {service.categoryName || 'Government Service'}
              </span>
              <h1 className="display-5 fw-extrabold mb-3">{service.title}</h1>
              <p className="lead text-muted fs-5 mb-4">{service.shortDescription}</p>

              <div className="d-flex flex-wrap gap-4 text-muted small fw-semibold">
                <div className="d-flex align-items-center gap-2">
                  <FaClock className="text-primary fs-5" />
                  <span>Processing Time: <strong className="text-dark-mode-white">{service.processingTime}</strong></span>
                </div>
                <div className="d-flex align-items-center gap-2">
                  <FaShieldHalved className="text-success fs-5" />
                  <span>Official Portal Submission</span>
                </div>
              </div>
            </div>

            <div className="col-lg-4 text-lg-end">
              <button
                onClick={() => openWhatsApp(service.title)}
                className="btn btn-whatsapp-custom btn-lg py-3 px-4 shadow-lg w-100 justify-content-center mb-2"
              >
                <FaWhatsapp className="fs-4" />
                <span>Apply via WhatsApp</span>
              </button>
              {service.showPortalButton !== false && service.portalUrl && (
                <a
                  href={service.portalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline-primary btn-sm w-100 py-2 d-inline-flex align-items-center justify-content-center gap-1.5"
                >
                  <FaGlobe /> {service.portalButtonText || 'Official Govt Portal Link'} <FaUpRightFromSquare style={{ fontSize: '0.65rem' }} />
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-8">
              <div className="glass-card p-4 p-md-5 mb-4 border">
                <h4 className="fw-bold mb-3">Service Overview</h4>
                <p className="text-muted leading-relaxed mb-4">{service.fullDescription || service.shortDescription}</p>

                {/* Requirements Checklist */}
                <h5 className="fw-bold mb-3 d-flex align-items-center gap-2">
                  <FaFileCircleCheck className="text-primary" />
                  <span>Required Documents Checklist (क्या-क्या दस्तावेज लगेंगे)</span>
                </h5>
                <ul className="list-unstyled d-flex flex-column gap-2.5 mb-5">
                  {reqList.map((req, i) => (
                    <li key={i} className="d-flex align-items-start gap-3 p-3 rounded-3 bg-card-hover border">
                      <FaCheckDouble className="text-success mt-1 flex-shrink-0 fs-5" />
                      <span className="fw-semibold text-dark-mode-white">{req}</span>
                    </li>
                  ))}
                </ul>

                {/* Step-by-Step Procedure */}
                <h5 className="fw-bold mb-3">Application Procedure</h5>
                <ol className="list-group list-group-numbered mb-4">
                  {(service.procedure || [
                    "Click WhatsApp Apply button below",
                    "Send clear document photos to our operator",
                    "Receive application acknowledgment slip & track status"
                  ]).map((step, i) => (
                    <li key={i} className="list-group-item bg-transparent text-dark-mode-white border-bottom py-3">
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="col-lg-4">
              <div style={{ position: 'sticky', top: '110px', zIndex: 10 }}>
                <div className="glass-card p-4 border shadow-sm mb-4">
                  <h5 className="fw-bold mb-3">Ready to Start?</h5>
                  <p className="text-muted small mb-4">
                    Send required document photos on WhatsApp and our digital operator will process your form immediately.
                  </p>

                  <button
                    onClick={() => openWhatsApp(service.title)}
                    className="btn btn-whatsapp-custom w-100 py-3 justify-content-center mb-3"
                  >
                    <FaWhatsapp className="fs-4" />
                    <span>Apply via WhatsApp</span>
                  </button>

                  {service.showPortalButton !== false && service.portalUrl && (
                    <a
                      href={service.portalUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-outline-secondary w-100 py-2.5 d-inline-flex align-items-center justify-content-center gap-2 mb-3"
                    >
                      <FaGlobe /> {service.portalButtonText || 'Official Govt Portal Link'}
                    </a>
                  )}

                  <div className="text-center text-muted small">
                    🔒 100% Data Confidentiality & Safe Processing
                  </div>
                </div>

                <div className="glass-card p-4 border">
                  <h6 className="fw-bold mb-2">Have Questions?</h6>
                  <p className="text-muted small mb-3">Need clarification on document rules or fees?</p>
                  <button
                    onClick={() => openWhatsApp(`Questions regarding ${service.title}`)}
                    className="btn btn-outline-custom w-100 py-2"
                  >
                    Ask Operator on WhatsApp
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ServiceDetail;
