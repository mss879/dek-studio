import React, { ReactNode } from 'react';

interface ProjectCategoryProps {
  title: string;
  children: ReactNode;
  actions?: ReactNode;
}

const ProjectCategory: React.FC<ProjectCategoryProps> = ({ title, children, actions }) => {
  return (
    <div className="mb-16">
      <div className="flex flex-wrap items-end justify-between gap-3 mb-8">
        <h3 className="text-2xl font-bold text-gray-900 pb-3 border-b-2 border-blue-600 inline-block">
          {title}
        </h3>
        {actions ? <div className="pb-3">{actions}</div> : null}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {children}
      </div>
    </div>
  );
};

export default ProjectCategory;