import { useState } from "react";
import React, { useId } from 'react';

export const Input = React.forwardRef(function Input({ label, type = "text", placeholder, className, ...props }, ref) {
  const id = useId();
  return (
    <div>
      {label &&
        <label
          className='block mb-2 text-sm font-medium text-gray-700'
          htmlFor={id}
        >
          {label}
        </label>}
      <input type={type}
        className={`bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 ${className || ''}`}
        ref={ref}
        {...props}
        id={id}
        placeholder={placeholder}
      />
    </div>
  )
});
