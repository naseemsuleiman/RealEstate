// src/pages/Listings.js
import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import PropertyCard from '../components/PropertyCard';
import Filter from '../components/Filter';
import { getProperties } from '../services/api';

const Listings = () => {
  const [properties, setProperties] = useState([]);
  const [filteredProperties, setFilteredProperties] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const fetchData = async () => {
      const data = await getProperties();
      setProperties(data);
      setLoading(false);
    };
    fetchData();
  }, []);

  useEffect(() => {
    // Get search parameters from URL
    const typeFilter = searchParams.get('type');
    const locationFilter = searchParams.get('location');
    const propertyTypeFilter = searchParams.get('propertyType');

    let filtered = properties;

    // Apply filters from search parameters
    if (typeFilter) {
      filtered = filtered.filter(property => property.type === typeFilter);
      setFilter(typeFilter);
    } else if (filter !== 'all') {
      filtered = filtered.filter(property => 
        filter === 'sale' 
          ? property.type === 'sale'
          : property.type === 'rent'
      );
    }

    if (locationFilter) {
      filtered = filtered.filter(property => 
        property.city.toLowerCase().includes(locationFilter.toLowerCase())
      );
    }

    if (propertyTypeFilter) {
      // This is a simple implementation - you might want to add a propertyType field to your data
      // For now, we'll just filter by name containing the property type
      filtered = filtered.filter(property => 
        property.name.toLowerCase().includes(propertyTypeFilter.toLowerCase())
      );
    }

    setFilteredProperties(filtered);
  }, [filter, properties, searchParams]);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
        <p className="mt-4 text-gray-600">Loading properties...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 mt-16">
      <h1 className="text-3xl font-bold mb-8 text-center">Property Listings</h1>
      
      {/* Filter Section */}
      <Filter filter={filter} setFilter={setFilter} />
      
      {/* Properties Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProperties.map(property => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
      
      {filteredProperties.length === 0 && (
        <div className="text-center py-12">
          <p className="text-xl text-gray-600">No properties found matching your criteria.</p>
        </div>
      )}
    </div>
  );
};

export default Listings;