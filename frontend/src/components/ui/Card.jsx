export const Card = ({ children, className = '' }) => {
    return (
      <div className={`rounded-xl shadow-md p-6 sm:p-8 ${className}`}>
        {children}
      </div>
    );
  };