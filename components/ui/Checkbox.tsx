
import React from 'react';

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  id: string;
  children?: React.ReactNode;
  error?: string;
}

export const Checkbox: React.FC<CheckboxProps> = ({ label, id, children, error, ...props }) => {
  return (
    <div>
      <div className="relative flex items-start">
        <div className="flex items-center h-5 mt-1">
          <input
            id={id}
            name={id}
            type="checkbox"
            className={`peer h-4 w-4 shrink-0 rounded-sm border ${error ? 'border-red-500' : 'border-gray-500'} bg-transparent ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 checked:bg-white checked:border-white appearance-none`}
            aria-invalid={!!error}
            aria-describedby={error ? `${id}-error` : undefined}
            {...props}
          />
          <svg
            className="absolute w-4 h-4 hidden peer-checked:block pointer-events-none text-black"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </div>
        <div className="ml-3 text-sm">
          <label
            htmlFor={id}
            className={`font-medium ${error ? 'text-red-400' : 'text-gray-300'}`}
          >
            {children || label}
          </label>
        </div>
      </div>
      {error && <p id={`${id}-error`} className="mt-1.5 ml-7 text-xs text-red-400">{error}</p>}
    </div>
  );
};
