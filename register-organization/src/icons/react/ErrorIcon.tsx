import React from 'react';

interface ErrorIconProps {
  className?: string;
  width?: number;
  height?: number;
}

const ErrorIcon: React.FC<ErrorIconProps> = ({ 
  className = "w-6 h-6 text-gray-800 dark:text-white", 
  width = 24, 
  height = 24 
}) => {
  return (
    <svg 
      className={className}
      aria-hidden="true" 
      xmlns="http://www.w3.org/2000/svg" 
      width={width} 
      height={height} 
      fill="none" 
      viewBox="0 0 24 24"
    >
      <path 
        stroke="currentColor" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        strokeWidth="2" 
        d="m15 9-6 6m0-6 6 6m6-3a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
      />
    </svg>
  );
};

export default ErrorIcon;
