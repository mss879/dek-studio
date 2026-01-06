import React from 'react';
import { Lightbulb, Wind, Droplet, Shield, Briefcase } from 'lucide-react';

const ServiceCategories: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
      <div className="bg-gray-50 p-6 rounded-lg shadow-sm flex flex-col items-center text-center">
        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
          <Lightbulb className="h-8 w-8 text-blue-600" />
        </div>
        <h3 className="text-lg font-bold text-gray-900 mb-2">Electrical</h3>
        <p className="text-gray-600">Power distribution, lighting, and control systems installations.</p>
      </div>
      
      <div className="bg-gray-50 p-6 rounded-lg shadow-sm flex flex-col items-center text-center">
        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
          <Wind className="h-8 w-8 text-blue-600" />
        </div>
        <h3 className="text-lg font-bold text-gray-900 mb-2">Mechanical</h3>
        <p className="text-gray-600">HVAC systems, ventilation, and specialized mechanical installations.</p>
      </div>
      
      <div className="bg-gray-50 p-6 rounded-lg shadow-sm flex flex-col items-center text-center">
        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
          <Droplet className="h-8 w-8 text-blue-600" />
        </div>
        <h3 className="text-lg font-bold text-gray-900 mb-2">Plumbing</h3>
        <p className="text-gray-600">Water networks, drainage, and sustainable water management solutions.</p>
      </div>
      
      <div className="bg-gray-50 p-6 rounded-lg shadow-sm flex flex-col items-center text-center">
        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
          <Shield className="h-8 w-8 text-blue-600" />
        </div>
        <h3 className="text-lg font-bold text-gray-900 mb-2">Fire Protection</h3>
        <p className="text-gray-600">Fire safety systems and installations for property protection.</p>
      </div>
      
      <div className="bg-gray-50 p-6 rounded-lg shadow-sm flex flex-col items-center text-center">
        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
          <Briefcase className="h-8 w-8 text-blue-600" />
        </div>
        <h3 className="text-lg font-bold text-gray-900 mb-2">Specialized</h3>
        <p className="text-gray-600">Custom aluminum and steel fabrication solutions for diverse requirements.</p>
      </div>
    </div>
  );
};

export default ServiceCategories;