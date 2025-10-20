
import React from 'react';

export const LoadingSpinner: React.FC = () => (
  <div className="flex flex-col items-center justify-center text-center">
    <div className="w-16 h-16 border-4 border-blue-500 border-dashed rounded-full animate-spin border-t-transparent"></div>
    <p className="mt-4 text-slate-600 font-semibold text-lg">따뜻한 응원 메시지를 만들고 있어요...</p>
  </div>
);
