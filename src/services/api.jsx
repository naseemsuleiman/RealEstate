// src/services/api.js
// Mock data for demonstration
const mockProperties = [
  {
    id: 1,
    name: "Modern Downtown Apartment",
    type: "rent",
    price: 2500,
    bedrooms: 2,
    bathrooms: 2,
    area: 1200,
    city: "New York",
    state: "NY",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=600&q=80",
    ownerName: "John Smith",
    contactNumber: "(555) 123-4567"
  },
  {
    id: 2,
    name: "Luxury Suburban House",
    type: "sale",
    price: 750000,
    bedrooms: 4,
    bathrooms: 3,
    area: 2500,
    city: "San Francisco",
    state: "CA",
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=600&q=80",
    ownerName: "Sarah Johnson",
    contactNumber: "(555) 987-6543"
  },
  {
    id: 3,
    name: "Cozy Studio Apartment",
    type: "rent",
    price: 1200,
    bedrooms: 1,
    bathrooms: 1,
    area: 600,
    city: "Chicago",
    state: "IL",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=600&q=80",
    ownerName: "Mike Wilson",
    contactNumber: "(555) 456-7890"
  },
  {
    id: 4,
    name: "Spacious Family Home",
    type: "sale",
    price: 950000,
    bedrooms: 5,
    bathrooms: 4,
    area: 3200,
    city: "Austin",
    state: "TX",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=80",
    ownerName: "Emily Davis",
    contactNumber: "(555) 234-5678"
  },
  {
    id: 5,
    name: "Downtown Penthouse",
    type: "rent",
    price: 5000,
    bedrooms: 3,
    bathrooms: 3,
    area: 1800,
    city: "Miami",
    state: "FL",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=600&q=80",
    ownerName: "Robert Brown",
    contactNumber: "(555) 345-6789"
  },
  {
    id: 6,
    name: "Beachfront Villa",
    type: "sale",
    price: 2500000,
    bedrooms: 6,
    bathrooms: 5,
    area: 4500,
    city: "San Diego",
    state: "CA",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80",
    ownerName: "Lisa Anderson",
    contactNumber: "(555) 876-5432"
  }
];

// Simulate API calls with timeouts
export const getProperties = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockProperties);
    }, 1000);
  });
};

export const getFeaturedProperties = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockProperties.slice(0, 3));
    }, 800);
  });
};

export const getPropertyById = (id) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const property = mockProperties.find(prop => prop.id === parseInt(id));
      if (property) {
        resolve(property);
      } else {
        reject(new Error("Property not found"));
      }
    }, 500);
  });
};