import React, { useState, useEffect } from 'react';
import SEO from '../components/common/SEO';
import HeroSection from '../components/sections/HeroSection';
import SearchBar from '../components/sections/SearchBar';
import CategoriesGrid from '../components/sections/CategoriesGrid';
import PopularServices from '../components/sections/PopularServices';
import WhyChooseUs from '../components/sections/WhyChooseUs';
import HowItWorks from '../components/sections/HowItWorks';
import StatsSection from '../components/sections/StatsSection';
import TestimonialsSection from '../components/sections/TestimonialsSection';
import FAQSection from '../components/sections/FAQSection';
import CTASection from '../components/sections/CTASection';
import MapSection from '../components/sections/MapSection';
import { serviceApi, testimonialApi, faqApi } from '../services/api';
import { getOrganizationSchema } from '../utils/seo';

const Home = () => {
  const [services, setServices] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [faqs, setFaqs] = useState([]);

  useEffect(() => {
    serviceApi.getAllServices()
      .then(res => {
        if (res.data) setServices(res.data);
      })
      .catch(err => console.log('Using default services fallback'));

    testimonialApi.getAll()
      .then(res => {
        if (res.data) setTestimonials(res.data);
      })
      .catch(err => console.log('Using default testimonials fallback'));

    faqApi.getAll()
      .then(res => {
        if (res.data) setFaqs(res.data);
      })
      .catch(err => console.log('Using default FAQs fallback'));
  }, []);

  return (
    <>
      <SEO
        title="Home - Official Digital & Government Services"
        description="Apply for PAN Card, MP Online, RTO, Income Certificate, Domicile, Banking, and Scholarship forms with 1-click WhatsApp assistance."
        schema={getOrganizationSchema()}
      />

      <HeroSection />

      <div className="container">
        <SearchBar services={services} />
      </div>

      <CategoriesGrid />
      
      <PopularServices services={services} />

      <WhyChooseUs />

      <HowItWorks />

      <StatsSection />

      <TestimonialsSection testimonials={testimonials} />

      <FAQSection faqs={faqs} />

      <CTASection />

      <MapSection />
    </>
  );
};

export default Home;
