import React from 'react';
import { Building2, Mail, FileText, CreditCard, Users, FileCheck } from 'lucide-react';

interface InfoItem {
  icon: React.ReactNode;
  title: string;
  value: string;
}

const CorporateInfoSection: React.FC = () => {
  const infoItems: InfoItem[] = [
    {
      icon: <Building2 className="h-5 w-5 text-blue-600" />,
      title: "Company",
      value: "DEK Studio (Pvt) Ltd"
    },
    {
      icon: <Building2 className="h-5 w-5 text-blue-600" />,
      title: "Head Office",
      value: "No 10, Albert Crescent, Colombo 07, Sri Lanka"
    },
    {
      icon: <Mail className="h-5 w-5 text-blue-600" />,
      title: "Email",
      value: "info@dek-studio.com"
    },
    {
      icon: <FileText className="h-5 w-5 text-blue-600" />,
      title: "Company Registration",
      value: "PV127635"
    },
    {
      icon: <CreditCard className="h-5 w-5 text-blue-600" />,
      title: "Bankers",
      value: "Sampath Bank PLC"
    },
    {
      icon: <FileCheck className="h-5 w-5 text-blue-600" />,
      title: "Auditor",
      value: "Jayasinghe and Company (Pvt) Ltd"
    },
    {
      icon: <Users className="h-5 w-5 text-blue-600" />,
      title: "Secretary",
      value: "G.W. Secretaries & Accountants (Pvt) Ltd"
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Corporate Information</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Key details about DEK Studio's corporate structure and official information.
          </p>
        </div>
        
        <div className="card relative flex flex-col gap-4 p-6 rounded-lg overflow-hidden max-w-3xl mx-auto" style={{
          backgroundImage: `
            radial-gradient(at 88% 40%, hsla(240, 15%, 9%, 1) 0px, transparent 85%),
            radial-gradient(at 49% 30%, hsla(240, 15%, 9%, 1) 0px, transparent 85%),
            radial-gradient(at 14% 26%, hsla(240, 15%, 9%, 1) 0px, transparent 85%),
            radial-gradient(at 0% 64%, hsl(220, 99%, 26%) 0px, transparent 85%),
            radial-gradient(at 41% 94%, hsl(220, 97%, 36%) 0px, transparent 85%),
            radial-gradient(at 100% 99%, hsl(220, 94%, 13%) 0px, transparent 85%)
          `
        }}>
          {/* Border effect */}
          <div className="card__border absolute z-0 inset-0 overflow-hidden"></div>
          
          {/* Content */}
          <div className="relative z-10">
            <div className="card_title__container mb-6">
              <span className="card_title text-xl font-bold text-white">Corporate Details</span>
              <p className="card_paragraph text-sm text-gray-300 mt-1">
                Official information about DEK Studio (Pvt) Ltd
              </p>
            </div>
            
            <hr className="line w-full h-[0.1rem] bg-gray-800 border-none my-4" />
            
            <div className="space-y-4 mt-6">
              {infoItems.map((item, index) => (
                <div key={index} className="flex items-center hover:bg-gray-800/50 p-2 rounded-lg transition-colors">
                  <div className="bg-gray-800 p-2 rounded-lg mr-4">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">{item.title}</p>
                    <p className="text-white font-medium">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CorporateInfoSection;