import React from 'react';
import SectionHeading from './SectionHeading';

interface Certification {
  image: string;
  alt: string;
  title: string;
  caption: string;
  imgClass: string;
}

const certifications: Certification[] = [
  {
    image: '/Certifications and Memberships/ISO 9001-2015 Quality Management System.jpg',
    alt: 'ISO 9001:2015 Quality Management System certificate',
    title: 'ISO 9001:2015',
    caption: 'Quality Management System',
    imgClass: 'max-h-60 shadow-md rounded-sm',
  },
  {
    image:
      '/Certifications and Memberships/CIDA - Contruction Industry Development Authority.png',
    alt: 'CIDA Construction Industry Development Authority registration',
    title: 'CIDA',
    caption: 'Construction Industry Development Authority',
    imgClass: 'max-h-32',
  },
  {
    image: '/Certifications and Memberships/CCI Gold Member.png',
    alt: 'CCI Gold Member of the Chamber of Construction Industry of Sri Lanka',
    title: 'CCI Gold Member',
    caption: 'Chamber of Construction Industry of Sri Lanka',
    imgClass: 'max-h-40',
  },
];

const CertificationsSection: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-6">
        <SectionHeading
          title="Certifications and Memberships"
          subtitle="DEK Studio holds international certifications and industry memberships that reflect our commitment to quality, engineering excellence and regulatory compliance in every project we undertake."
          className="mb-16"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {certifications.map((cert) => (
            <div
              key={cert.title}
              className="flex flex-col items-center text-center bg-white rounded-xl border border-gray-200 shadow-sm p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-blue-300"
            >
              <div className="h-64 w-full flex items-center justify-center mb-6">
                <img
                  src={cert.image}
                  alt={cert.alt}
                  className={`${cert.imgClass} max-w-full w-auto object-contain`}
                  loading="lazy"
                />
              </div>
              <div className="w-12 h-0.5 bg-blue-600 rounded-full mb-4"></div>
              <h3 className="text-xl md:text-2xl font-bold text-blue-900 mb-2">
                {cert.title}
              </h3>
              <p className="text-gray-600">{cert.caption}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
