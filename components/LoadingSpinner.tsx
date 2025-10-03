import React from 'react';

interface LoadingSpinnerProps {
    message?: string;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ message }) => {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 animate-fade-in">
      <div className="w-16 h-16 border-4 border-brand-light-green border-t-transparent rounded-full animate-spin mb-4"></div>
      <p className="text-xl font-semibold text-white">{message || 'Loading...'}</p>
    </div>
  );
};

export default LoadingSpinner;