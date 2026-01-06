import React from 'react';
import { Target } from 'lucide-react';

const MissionCard: React.FC = () => {
  return (
    <div className="card relative flex flex-col gap-4 p-8 w-full rounded-xl overflow-hidden shadow-lg transition-all duration-300 h-full hover:shadow-2xl group" style={{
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
        <div className="flex items-center mb-6">
          <div className="bg-blue-600/90 w-14 h-14 rounded-xl flex items-center justify-center mr-4 shadow-lg shadow-blue-600/20 transform transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
            <Target className="h-7 w-7 text-white" />
          </div>
          <span className="card_title text-2xl font-bold text-white">Mission</span>
        </div>
        
        <hr className="line w-full h-[0.1rem] bg-gray-800 border-none my-4" />
        
        <p className="text-white text-xl mt-6 mb-6 leading-relaxed font-medium">
          "To provide a Quality Professional service in Electro-Mechanical Construction, exceeding customer expectations by the effective utilization of all resources within the best practices of the Industry."
        </p>
        
        <div className="absolute bottom-4 right-4 w-20 h-20 bg-blue-500/10 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
      </div>
    </div>
  );
};

export default MissionCard;