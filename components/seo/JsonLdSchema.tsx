import React from 'react';

export const JsonLdSchema: React.FC = () => {
  const schemaData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'MedicalClinic',
        '@id': 'https://suulanta.com/#clinic',
        'name': 'SUULANTA Ayurveda & Panchakarma Clinic',
        'url': 'https://suulanta.com',
        'telephone': '+917838334096',
        'email': 'info@suulanta.com',
        'address': {
          '@type': 'PostalAddress',
          'streetAddress': 'Surendra Nagar',
          'addressLocality': 'Aligarh',
          'addressRegion': 'Uttar Pradesh',
          'postalCode': '202001',
          'addressCountry': 'IN',
        },
        'medicalSpecialty': ['Ayurvedic', 'Panchakarma'],
        'priceRange': '₹₹',
        'openingHoursSpecification': [
          {
            '@type': 'OpeningHoursSpecification',
            'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            'opens': '10:00',
            'closes': '20:00',
          },
        ],
      },
      {
        '@type': 'Physician',
        '@id': 'https://suulanta.com/#doctor',
        'name': 'Vaidya Vaibhav Sharma',
        'jobTitle': 'Ayurvedic Physician & Panchakarma Specialist',
        'medicalSpecialty': 'Ayurveda',
        'alumniOf': 'BAMS',
        'worksFor': {
          '@id': 'https://suulanta.com/#clinic',
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
    />
  );
};