import React from 'react';

interface Props {
  className?: string;
  type?: 'card' | 'text' | 'hero';
}

export const Skeleton: React.FC<Props> = ({ className = '', type = 'text' }) => {
  if (type === 'card') {
    return (
      <div className={`animate-pulse bg-gray-200 rounded-xl overflow-hidden ${className}`}>
        <div className="h-48 bg-gray-300 w-full mb-4"></div>
        <div className="p-4 space-y-3">
          <div className="h-6 bg-gray-300 rounded w-3/4"></div>
          <div className="h-4 bg-gray-300 rounded w-1/2"></div>
        </div>
      </div>
    );
  }

  if (type === 'hero') {
    return (
      <div className={`animate-pulse flex flex-col md:flex-row items-center gap-12 py-20 ${className}`}>
        <div className="flex-1 space-y-6">
          <div className="h-10 bg-gray-300 rounded w-full"></div>
          <div className="h-6 bg-gray-300 rounded w-3/4"></div>
          <div className="h-12 bg-gray-300 rounded w-40"></div>
        </div>
        <div className="flex-1 h-80 bg-gray-300 rounded-2xl w-full"></div>
      </div>
    );
  }

  return (
    <div className={`animate-pulse bg-gray-200 rounded ${className}`}>
      &nbsp;
    </div>
  );
};
