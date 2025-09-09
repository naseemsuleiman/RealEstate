// src/components/PropertyCard.jsx
import React from 'react';
import ImageWithFallback from './ImageWithFallback';
import Button from './ui/Button';

const PropertyCard = ({ property }) => {
  const formatPrice = (price) => {
    if (property.type === 'rent') {
      return `$${price.toLocaleString()}/mo`;
    }
    return `$${price.toLocaleString()}`;
  };

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:scale-105">
      <ImageWithFallback 
        src={property.image} 
        alt={property.name} 
        className="w-full h-48 object-cover"
      />
      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-semibold text-gray-900">{property.name}</h3>
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${property.type === 'sale' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-900'}`}>
            {property.type === 'sale' ? 'For Sale' : 'For Rent'}
          </span>
        </div>
        <p className="text-gray-600 mb-3">{property.city}, {property.state}</p>
        <p className="text-2xl font-bold text-blue-700 mb-4">{formatPrice(property.price)}</p>
        
        <div className="flex justify-between text-sm text-gray-500 mb-4">
          <span>{property.bedrooms} {property.bedrooms === 1 ? 'Bed' : 'Beds'}</span>
          <span>{property.bathrooms} {property.bathrooms === 1 ? 'Bath' : 'Baths'}</span>
          <span>{property.area.toLocaleString()} sq ft</span>
        </div>
        
        <div className="border-t border-gray-200 pt-4 mb-4">
          <p className="text-sm text-gray-600">Contact: {property.contactNumber}</p>
          <p className="text-sm text-gray-600">Owner: {property.ownerName}</p>
        </div>
        
        <Button variant="primary" className="w-full">
          View Details
        </Button>
      </div>
    </div>
  );
};

export default PropertyCard;