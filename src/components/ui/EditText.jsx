// src/components/ui/EditText.jsx
import React from 'react';

const EditText = ({ 
  value, 
  onChange, 
  placeholder, 
  type = 'text',
  className = '',
  disabled = false
}) => {
  return (
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      disabled={disabled}
      className={`w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-blue-900 transition-colors duration-200 ${className} ${
        disabled ? 'bg-gray-100 cursor-not-allowed' : 'bg-white'
      }`}
    />
  );
};

export default EditText;