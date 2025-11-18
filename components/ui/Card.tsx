
import React from 'react';

interface CardProps {
  children: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({ children }) => (
  <div className="w-full max-w-md bg-black/30 backdrop-blur-xl border border-white/10 rounded-3xl p-8 sm:p-12 shadow-2xl animate-pulse-glow transition-all duration-300 hover:scale-[1.01]">
    {children}
  </div>
);
