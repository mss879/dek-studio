import React from 'react';
import { MapPin } from 'lucide-react';
import ProjectImageHover from './ProjectImageHover';

interface ProjectCardProps {
  title: string;
  location: string;
  description?: string;
  mainImage: string;
  hoverImage: string;
  isMainContractor?: boolean;
  category?: string;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ 
  title, 
  location, 
  description, 
  mainImage, 
  hoverImage,
  isMainContractor = false,
  category
}) => {
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-lg border border-gray-100 transition-transform duration-300 hover:shadow-xl hover:-translate-y-1">
      <div className="h-48 overflow-hidden">
        <ProjectImageHover 
          mainImage={mainImage} 
          hoverImage={hoverImage} 
          alt={title}
        />
      </div>
      <div className="p-6">
        <div className="flex items-center mb-2">
          <MapPin className="h-4 w-4 text-blue-600 mr-1" />
          <span className="text-sm text-blue-600 font-medium">{location}</span>
          {isMainContractor && (
            <span className="ml-2 px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded">
              Main MEP Contractor
            </span>
          )}
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
        {description && <p className="text-gray-600 mb-4">{description}</p>}
      </div>
    </div>
  );
};

export default ProjectCard;