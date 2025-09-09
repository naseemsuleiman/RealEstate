// SearchBar.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Dropdown from "./Dropdown";
import Button from "./Button";

const SearchBar = () => {
  const [selectedRentType, setSelectedRentType] = useState("");
  const [selectedHouseType, setSelectedHouseType] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (selectedRentType) params.append("rent", selectedRentType);
    if (selectedHouseType) params.append("house", selectedHouseType);
    if (selectedLocation) params.append("location", selectedLocation);

    navigate(`/listings?${params.toString()}`);
  };

  return (
    <div className="w-full px-4 sm:px-6 -mt-16 relative z-10">
      <div className="w-full max-w-6xl mx-auto bg-white rounded-2xl p-6 shadow-xl">
        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <Dropdown
            options={["For Rent", "For Sale"]}
            placeholder="For Rent"
            value={selectedRentType}
            onChange={setSelectedRentType}
            leftIcon={
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
            }
            className="w-full sm:flex-1"
          />

          <Dropdown
            options={["Apartment", "House", "Villa"]}
            placeholder="House"
            value={selectedHouseType}
            onChange={setSelectedHouseType}
            leftIcon={
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
                <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
              </svg>
            }
            className="w-full sm:flex-1"
          />

          <Dropdown
            options={["Nairobi", "Mombasa", "Kisumu"]}
            placeholder="Location"
            value={selectedLocation}
            onChange={setSelectedLocation}
            leftIcon={
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
            }
            className="w-full sm:flex-1"
          />

          <Button 
            variant="primary" 
            className="w-full sm:w-auto px-6 py-3 text-sm font-semibold rounded-xl"
            onClick={handleSearch}
          >
            Find Property
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SearchBar;
