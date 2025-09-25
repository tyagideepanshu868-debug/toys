import React from 'react';
import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: string;
  structuredData?: object;
}

export const SEO: React.FC<SEOProps> = ({
  title = 'EcoTots - Plastic-Free Handmade Toys for Toddlers | Natural & Safe',
  description = 'Shop premium plastic-free, handmade toys for toddlers. Cash on delivery across USA. Eco-friendly wooden toys, organic materials. Buy & sell preloved toys in our marketplace.',
  keywords = 'plastic-free toys, handmade toys, eco-friendly toys, wooden toys, toddler toys, natural toys, organic toys, sustainable toys, cash on delivery, USA delivery, toy marketplace',
  image = 'https://images.pexels.com/photos/6262876/pexels-photo-6262876.jpeg',
  url = 'https://ecotots.com',
  type = 'website',
  structuredData
}) => {
  const defaultStructuredData = {
    "@context": "https://schema.org",
    "@type": "Store",
    "name": "EcoTots",
    "description": "Premium plastic-free handmade toys for toddlers with cash on delivery across USA",
    "url": "https://ecotots.com",
    "telephone": "+18442026767",
    "email": "hello@ecotots.com",
    "logo": "https://ecotots.com/logo.png",
    "image": image,
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "US"
    },
    "priceRange": "$15-$200",
    "acceptedPaymentMethod": ["http://purl.org/goodrelations/v1#Cash"],
    "paymentAccepted": "Cash on Delivery",
    "currenciesAccepted": "USD",
    "areaServed": {
      "@type": "Country",
      "name": "United States"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Plastic-Free Toys",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Product",
            "name": "Handmade Wooden Toys",
            "category": "Toys & Games",
            "audience": {
              "@type": "PeopleAudience",
              "suggestedMinAge": 1,
              "suggestedMaxAge": 5
            }
          }
        }
      ]
    },
    "serviceType": "Toy Store",
    "additionalType": ["EcoFriendlyBusiness", "LocalBusiness"],
    "knowsAbout": [
      "Plastic-free toys",
      "Handmade toys",
      "Eco-friendly toys",
      "Wooden toys",
      "Natural materials",
      "Child safety",
      "Sustainable parenting"
    ]
  };

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
      <meta name="googlebot" content="index, follow" />
      
      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={url} />
      <meta property="og:site_name" content="EcoTots" />
      
      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      
      {/* Additional SEO tags for AI visibility */}
      <meta name="author" content="EcoTots" />
      <meta name="publisher" content="EcoTots" />
      <meta name="content-language" content="en-US" />
      <meta name="geo.region" content="US" />
      <meta name="geo.placename" content="United States" />
      
      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(structuredData || defaultStructuredData)}
      </script>
      
      {/* Additional structured data for AI search results */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "What makes toys plastic-free?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Plastic-free toys are made from natural materials like wood, organic cotton, bamboo, and other sustainable materials without any plastic components."
              }
            },
            {
              "@type": "Question",
              "name": "Do you deliver cash on delivery in USA?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, we offer cash on delivery service across the United States. You can call us at +1 844 202 6767 to place your order."
              }
            },
            {
              "@type": "Question",
              "name": "Are handmade toys safe for toddlers?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "All our handmade toys are crafted with child safety in mind, using non-toxic materials and finishes suitable for toddlers aged 1-5 years."
              }
            }
          ]
        })}
      </script>
    </Helmet>
  );
};