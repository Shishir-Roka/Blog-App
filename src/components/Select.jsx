import React, { useId } from 'react';

function Select(
  { options = [], label, className, ...props },
  ref
) {
  const id = useId();

  return (
    <div className={`w-full ${className || ''}`}>
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-gray-700">
          {label}
        </label>
      )}
      <select
        {...props}
        ref={ref}
        id={id}
        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
      >
        {options.map(({ value, label }) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default React.forwardRef(Select);

