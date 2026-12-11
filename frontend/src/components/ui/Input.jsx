export const Input = ({ name, value, onChange, placeholder, className = '' }) => (
    <input
      type="text"
      name={name}
      value={value || ''} // Ensure value is never undefined
      onChange={onChange}
      placeholder={placeholder}
      className={`block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm ${className}`}
    />
  );
  
  export const Textarea = ({ name, value, onChange, placeholder, rows = 3, className = '' }) => (
    <textarea
      name={name}
      value={value || ''} // Ensure value is never undefined
      onChange={onChange}
      placeholder={placeholder}
      rows={rows}
      className={`block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm ${className}`}
    />
  );