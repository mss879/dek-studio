import React from 'react';

const OrganizationSection: React.FC = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Organizational Structure</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Led by our Board of Directors and Managing Director, DEK Studio operates through specialized departments ensuring seamless coordination and execution of every project.
          </p>
        </div>
        
        <div className="bg-white p-8 rounded-lg shadow-lg border border-gray-100">
          <div className="flex flex-col items-center">
            <div className="bg-blue-600 text-white p-4 rounded-lg mb-8 w-64 text-center shadow-lg shadow-blue-200/50 hover:shadow-blue-300/50 hover:-translate-y-1 transition-all duration-300">
              <p className="font-bold">Board of Directors</p>
            </div>
            
            <div className="w-1 h-8 bg-blue-300"></div>
            
            <div className="bg-blue-600 text-white p-4 rounded-lg mb-8 w-64 text-center shadow-lg shadow-blue-200/50 hover:shadow-blue-300/50 hover:-translate-y-1 transition-all duration-300">
              <p className="font-bold">Managing Director</p>
            </div>
            
            <div className="w-1 h-8 bg-blue-300"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
              <div className="bg-gray-100 p-4 rounded-lg text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300 hover:bg-blue-50 border border-gray-200">
                <p className="font-bold text-gray-900 mb-2">Engineering Department</p>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>Design & Planning</li>
                  <li>Project Management</li>
                  <li>Quality Control</li>
                </ul>
              </div>
              
              <div className="bg-gray-100 p-4 rounded-lg text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300 hover:bg-blue-50 border border-gray-200">
                <p className="font-bold text-gray-900 mb-2">Procurement Department</p>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>Vendor Management</li>
                  <li>Material Sourcing</li>
                  <li>Inventory Control</li>
                </ul>
              </div>
              
              <div className="bg-gray-100 p-4 rounded-lg text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300 hover:bg-blue-50 border border-gray-200">
                <p className="font-bold text-gray-900 mb-2">Accounts Department</p>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>Financial Planning</li>
                  <li>Budget Management</li>
                  <li>Cost Control</li>
                </ul>
              </div>
              
              <div className="bg-gray-100 p-4 rounded-lg text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300 hover:bg-blue-50 border border-gray-200">
                <p className="font-bold text-gray-900 mb-2">Administration</p>
                <ul className="text-gray-600 text-sm space-y-1">
                  <li>HR Management</li>
                  <li>Office Operations</li>
                  <li>Legal Compliance</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OrganizationSection;