import React from 'react';

interface LoadingScreenProps {
  visible: boolean;
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({ visible }) => {
  return (
    <div
      className={`fixed inset-0 z-[60] flex items-center justify-center transition-opacity duration-500 ${
        visible ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
      aria-hidden={!visible}
    >
      <div className="absolute inset-0 bg-white" />

      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <img
          src="/LOGO dek1.png"
          alt="DEK Studio"
          className="h-14 sm:h-16 w-auto object-contain"
          width={220}
          height={70}
          loading="eager"
        />
        <p className="mt-6 text-2xl sm:text-3xl font-semibold text-gray-900">Welcome</p>
        <div className="mt-5 h-10 w-10 rounded-full border-2 border-blue-600/20 border-t-blue-600 animate-spin" />
      </div>
    </div>
  );
};

export default LoadingScreen;
