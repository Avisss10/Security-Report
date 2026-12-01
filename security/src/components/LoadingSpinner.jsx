import React from 'react';

const LoadingSpinner = () => {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-slate-200 border-t-indigo-600"></div>
    </div>
  );
};

export default LoadingSpinner;
