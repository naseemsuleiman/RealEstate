// src/components/ImageWithFallback.js
import React, { useState } from 'react';

const ImageWithFallback = ({ src, alt, className, fallbackSrc }) => {
  const [error, setError] = useState(false);
  
  const handleError = () => {
    setError(true);
  };

  return (
    <img 
      src={error ? fallbackSrc : src} 
      alt={alt} 
      className={className}
      onError={handleError}
    />
  );
};

// Default fallback image
ImageWithFallback.defaultProps = {
  fallbackSrc: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
};

export default ImageWithFallback;