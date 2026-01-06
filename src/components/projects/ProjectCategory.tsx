import React, { ReactNode } from 'react';

interface ProjectCategoryProps {
  title: string;
  children: ReactNode;
}

const ProjectCategory: React.FC<ProjectCategoryProps> = ({ title, children }) => {
  return (
    <div className="mb-16">
      <h3 className="text-2xl font-bold text-gray-900 mb-8 pb-3 border-b-2 border-blue-600 inline-block">
        {title}
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {children}
      </div>
    </div>
  );
};

export default ProjectCategory;