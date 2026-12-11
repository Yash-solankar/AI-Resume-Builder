'use client';

export const Button = ({ children, onClick, variant = 'primary', size = 'md', className = '' }) => {
  const baseStyle = 'inline-flex items-center justify-center rounded-lg font-semibold focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all duration-200';
  
  const variants = {
    primary: 'bg-primary text-white hover:bg-primary-hover focus:ring-primary',
    secondary: 'bg-secondary text-accent hover:bg-gray-200 focus:ring-accent',
  };

  const sizes = {
      md: 'px-5 py-2.5 text-sm',
      lg: 'px-6 py-3 text-base',
  };

  return (
    <button onClick={onClick} className={`${baseStyle} ${variants[variant]} ${sizes[size]} ${className}`}>
      {children}
    </button>
  );
};