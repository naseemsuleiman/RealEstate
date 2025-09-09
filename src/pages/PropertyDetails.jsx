// src/pages/PropertyDetails.js
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getPropertyById } from '../services/api';

const PropertyDetails = () => {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const data = await getPropertyById(id);
        setProperty(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProperty();
  }, [id]);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
        <p className="mt-4 text-gray-600">Loading property details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded max-w-md mx-auto">
          {error}
        </div>
        <Link to="/listings" className="mt-4 inline-block text-blue-600 hover:text-blue-800">
          ← Back to Properties
        </Link>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <p className="text-gray-600">Property not found.</p>
        <Link to="/listings" className="mt-4 inline-block text-blue-600 hover:text-blue-800">
          ← Back to Properties
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 mt-16">
      <Link to="/listings" className="text-blue-600 hover:text-blue-800 mb-4 inline-block">
        ← Back to Properties
      </Link>
      
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <img 
          src={property.image} 
          alt={property.name} 
          className="w-full h-64 md:h-96 object-cover"
        />
        
        <div className="p-6">
          <div className="flex justify-between items-start mb-4">
            <h1 className="text-3xl font-bold text-gray-900">{property.name}</h1>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
              property.type === 'sale' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
            }`}>
              {property.type === 'sale' ? 'For Sale' : 'For Rent'}
            </span>
          </div>
          
          <p className="text-xl text-gray-600 mb-4">{property.city}, {property.state}</p>
          
          <div className="flex items-center mb-6">
            <span className="text-3xl font-bold text-blue-700">
              {property.type === 'sale' ? `$${property.price.toLocaleString()}` : `$${property.price.toLocaleString()}/mo`}
            </span>
          </div>
          
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <span className="block text-2xl font-bold text-gray-900">{property.bedrooms}</span>
              <span className="text-gray-600">Bedrooms</span>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <span className="block text-2xl font-bold text-gray-900">{property.bathrooms}</span>
              <span className="text-gray-600">Bathrooms</span>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <span className="block text-2xl font-bold text-gray-900">{property.area.toLocaleString()}</span>
              <span className="text-gray-600">Sq Ft</span>
            </div>
          </div>
          
          <div className="border-t border-gray-200 pt-6 mb-6">
            <h2 className="text-xl font-semibold mb-4">Contact Information</h2>
            <div className="space-y-2">
              <p><span className="font-medium">Owner:</span> {property.ownerName}</p>
              <p><span className="font-medium">Phone:</span> {property.contactNumber}</p>
            </div>
          </div>
          
          <button className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
            Contact Owner
          </button>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;