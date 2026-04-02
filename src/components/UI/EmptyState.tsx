import React from 'react';

interface Props {
  message?: string;
  icon?: React.ReactNode;
}

export const EmptyState: React.FC<Props> = ({ 
  message = "No items available at the moment.",
  icon 
}) => {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center bg-gray-50 border border-gray-200 rounded-2xl h-full border-dashed min-h-[300px]">
      <div className="text-gray-400 mb-4 h-12 w-12 flex items-center justify-center">
        {icon || (
          <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
          </svg>
        )}
      </div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">Notice</h3>
      <p className="text-gray-600 mb-6">{message}</p>
    </div>
  );
};
