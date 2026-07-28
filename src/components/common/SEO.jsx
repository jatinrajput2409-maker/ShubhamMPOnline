import React from 'react';
import { Helmet } from 'react-helmet-async';
import { APP_NAME } from '../../utils/constants';

const SEO = ({ title, description, keywords, image, canonicalUrl, schema }) => {
  const siteTitle = title ? `${title} | ${APP_NAME}` : `${APP_NAME} - Fast MP Online & Government Services Portal`;
  const defaultDesc = "Your trusted Digital Service Center for PAN Card, MP Online, RTO, Income/Caste Certificates, AEPS, Banking, GST & Document Services. Quick WhatsApp application!";
  const metaDescription = description || defaultDesc;

  return (
    <Helmet>
      <title>{siteTitle}</title>
      <meta name="description" content={metaDescription} />
      {keywords && <meta name="keywords" content={keywords} />}
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={siteTitle} />
      <meta property="og:description" content={metaDescription} />
      {image && <meta property="og:image" content={image} />}
      
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={siteTitle} />
      <meta name="twitter:description" content={metaDescription} />
      {image && <meta name="twitter:image" content={image} />}
      
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}
      
      {/* JSON-LD Schema */}
      {schema && (
        <script type="application/ld+json">
          {schema}
        </script>
      )}
    </Helmet>
  );
};

export default SEO;
