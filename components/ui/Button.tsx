import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
}

export const Button: React.FC<ButtonProps> = ({ children, className, variant = 'primary', ...props }) => {
  const baseClasses = "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-brand-primary focus:ring-offset-2 focus:ring-offset-brand-secondary disabled:opacity-50 disabled:pointer-events-none";

  const variantClasses = {
    primary: "bg-brand-primary text-brand-secondary font-bold hover:bg-yellow-300",
    secondary: "bg-slate-700 text-slate-100 hover:bg-slate-600",
    ghost: "hover:bg-slate-700 hover:text-slate-100",
  };

  return (
    <button className={`${baseClasses} ${variantClasses[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};