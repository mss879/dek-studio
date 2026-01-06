import React from 'react';

interface ProjectFilterProps {
  activeFilter: string;
  setActiveFilter: (filter: string) => void;
}

const ProjectFilter: React.FC<ProjectFilterProps> = ({ activeFilter, setActiveFilter }) => {
  return (
    <div className="flex flex-wrap gap-2 mt-6 md:mt-0">
      <button 
        onClick={() => setActiveFilter('all')}
        className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
          activeFilter === 'all' 
            ? 'bg-blue-600 text-white' 
            : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
        }`}
      >
        All Projects
      </button>
      <button 
        onClick={() => setActiveFilter('completed')}
        className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
          activeFilter === 'completed' 
            ? 'bg-blue-600 text-white' 
            : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
        }`}
      >
        Completed
      </button>
      <button 
        onClick={() => setActiveFilter('ongoing')}
        className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
          activeFilter === 'ongoing' 
            ? 'bg-blue-600 text-white' 
            : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
        }`}
      >
        Ongoing
      </button>
    </div>
  );
};

export default ProjectFilter;