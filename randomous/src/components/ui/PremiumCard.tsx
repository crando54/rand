import React from 'react';

export const PremiumCard = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => {
  return (
    <div className={`bg-surface-100 rounded-[24px] p-6 shadow-premium transition-all duration-300 hover:bg-surface-200/50 ${className}`}>
      {children}
    </div>
  );
};