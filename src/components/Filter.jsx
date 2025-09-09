// src/components/Filter.js
import React from 'react';

const Filter = ({ filter, setFilter }) => {
  return (
    <div className="flex justify-center mb-8">
      <div className="flex space-x-4 bg-gray-100 p-2 rounded-lg shadow-sm">
        <button 
          className={`px-6 py-3 rounded-md transition-colors duration-200 ${filter === 'all' ? 'bg-blue-900 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'}`}
          onClick={() => setFilter('all')}
        >
          All Properties
        </button>
        <button 
          className={`px-6 py-3 rounded-md transition-colors duration-200 ${filter === 'sale' ? 'bg-blue-900 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'}`}
          onClick={() => setFilter('sale')}
        >
          For Sale
        </button>
        <button 
          className={`px-6 py-3 rounded-md transition-colors duration-200 ${filter === 'rent' ? 'bg-blue-900 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'}`}
          onClick={() => setFilter('rent')}
        >
          For Rent
        </button>
      </div>
    </div>
  );
};

export default Filter;