import React from 'react';

interface SectionHeadingProps {
  /** Small pill label shown above the title */
  badge?: string;
  title: string;
  subtitle?: string;
  /** Use on dark backgrounds to switch text to light colors */
  variant?: 'light' | 'dark';
  className?: string;
}

const SectionHeading: React.FC<SectionHeadingProps> = ({
  badge,
  title,
  subtitle,
  variant = 'light',
  className = '',
}) => {
  const isDark = variant === 'dark';

  return (
    <div className={`text-center max-w-3xl mx-auto ${className}`}>
      {badge && (
        <span
          className={`inline-block px-3 py-1 rounded-full text-sm font-medium mb-4 ${
            isDark ? 'bg-blue-500/20 text-blue-300' : 'bg-blue-100 text-blue-700'
          }`}
        >
          {badge}
        </span>
      )}

      <h2
        className={`text-3xl md:text-4xl font-bold relative inline-block ${
          isDark ? 'text-white' : 'text-gray-900'
        }`}
      >
        {title}
        <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-20 h-1 bg-blue-600 rounded-full"></span>
      </h2>

      {subtitle && (
        <p
          className={`text-lg mt-8 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
