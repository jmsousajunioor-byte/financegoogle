
import React, { ReactNode } from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  id: string;
  icon?: ReactNode;
  error?: string;
}

export const Input: React.FC<InputProps> = ({ label, id, icon, error, ...props }) => {
  return (
    <div className="h-[76px]">
      <div className="relative group">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-white transition-colors">
          {icon}
        </span>
        <input
          id={id}
          className={`peer w-full bg-transparent border-b-2 ${error ? 'border-red-500' : 'border-white/20'} text-white placeholder-transparent pt-4 pb-2 pl-10 focus:outline-none ${error ? 'focus:border-red-500' : 'focus:border-white'} transition-colors`}
          placeholder={label}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          {...props}
        />
        <label
          htmlFor={id}
          className={`absolute left-10 -top-3.5 ${error ? 'text-red-400' : 'text-gray-400'} text-sm transition-all 
                     peer-placeholder-shown:text-base ${error ? 'peer-placeholder-shown:text-red-400/80' : 'peer-placeholder-shown:text-gray-400'} peer-placeholder-shown:top-3.5 
                     peer-focus:-top-3.5 ${error ? 'peer-focus:text-red-400' : 'peer-focus:text-white'} peer-focus:text-sm`}
        >
          {label}
        </label>
        <div className={`absolute bottom-0 left-0 w-full h-0.5 ${error ? 'bg-red-500' : 'bg-white'} scale-x-0 group-focus-within:scale-x-100 transition-transform duration-300 origin-left`}></div>
      </div>
      {error && <p id={`${id}-error`} className="mt-1 text-xs text-red-400">{error}</p>}
    </div>
  );
};
