// src/pages/Home.js
import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Slider from "react-slick";
import PropertyCard from "../components/PropertyCard";
import { getProperties, getFeaturedProperties } from "../services/api";
import Header from "../components/Header";
import Button from "../components/ui/Button";
import Dropdown from "../components/ui/Dropdown";
import EditText from "../components/ui/EditText";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Home = () => {
  const [featuredProperties, setFeaturedProperties] = useState([]);
  const [allProperties, setAllProperties] = useState([]);
  const [selectedRentType, setSelectedRentType] = useState('');
  const [selectedHouseType, setSelectedHouseType] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [userName, setUserName] = useState('');
  const [userLocation, setUserLocation] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      const featured = await getFeaturedProperties();
      const all = await getProperties();
      setFeaturedProperties(featured);
      setAllProperties(all);
    };
    fetchData();
  }, []);

  const rentOptions = [
    { label: 'All Types', value: '' },
    { label: 'For Rent', value: 'rent' },
    { label: 'For Sale', value: 'sale' }
  ];

  const houseOptions = [
    { label: 'All Properties', value: '' },
    { label: 'House', value: 'house' },
    { label: 'Apartment', value: 'apartment' },
    { label: 'Villa', value: 'villa' }
  ];

  const locationOptions = [
    { label: 'All Locations', value: '' },
    { label: 'New York', value: 'New York' },
    { label: 'San Francisco', value: 'San Francisco' },
    { label: 'Chicago', value: 'Chicago' },
    { label: 'Austin', value: 'Austin' },
    { label: 'Miami', value: 'Miami' },
    { label: 'San Diego', value: 'San Diego' }
  ];

  // Function to handle search
  const handleSearch = () => {
    // Create query parameters based on selected filters
    const params = new URLSearchParams();
    
    if (selectedRentType) params.append('type', selectedRentType);
    if (selectedHouseType) params.append('propertyType', selectedHouseType);
    if (selectedLocation) params.append('location', selectedLocation);
    
    // Navigate to listings page with query parameters
    navigate(`/listings?${params.toString()}`);
  };

  // Slider settings
  const sliderSettings = {
    autoplay: true,
    autoplaySpeed: 5000,
    infinite: true,
    arrows: false,
    dots: true,
    fade: true,
  };

  const services = [
    {
      id: 1,
      title: 'Buy & Sell Properties',
      description: 'Find verified homes for sale or list your property with ease.',
      bgColor: 'bg-blue-50',
      iconPath: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 极速赛车开奖直播 极速赛车开奖结果 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    },
    {
      id: 2,
      title: 'Find Rental Homes',
      description: 'Browse through thousands of rental options suited to your needs',
      bgColor: 'bg-blue-100',
      shadow: 'shadow-md',
      iconPath: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2极速赛车开奖直播 极速赛车开奖结果 h14a2 2 0 002-2v-3a2 2 极速赛车开奖直播 极速赛车开奖结果 0 110-4V7a2 2 0 00-2-2H5z" />
    },
    {
      id: 3,
      title: 'Smart AI Property Search',
      description: 'Get instant recommendations based on your budget & location',
      bgColor: 'bg-blue-50',
      iconPath: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    },
    {
      id: 4,
      title: 'Safe & Secure Transactions',
      description: 'Verified listings & secure deals to ensure a smooth experience.',
      bgColor: 'bg-blue-50',
      iconPath: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
    }
  ];

  return (
    <div className="font-sans bg-gray-50">
      {/* Header */}
      <Header />

      {/* Hero Section with Carousel */}
      <section className="relative h-[90vh] text-white overflow-hidden">
        <Slider {...sliderSettings} className="h-full">
          {/* Slide 1 */}
          <div className="relative h-[90vh]">
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80"
              alt="Luxury Home"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/50"></div>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
              <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
                Find Your <span className="text-blue-300">Dream Home</span>
              </h1>
              <p className="text-lg md:text-xl mb-8 max-w-xl text-white/90">
                Discover exceptional properties for sale or rent in our exclusive collection
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/listings">
                  <button className="bg-white text-blue-900 px-8 py-3 rounded-full font-semibold hover:bg-blue-50 transition-all shadow-lg">
                    Browse Properties
                  </button>
                </Link>
               
              </div>
            </div>
          </div>

          {/* Slide 2 */}
          <div className="relative h-[90vh]">
            <img
              src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1600&q=80"
              alt="Modern Apartment"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/50"></div>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
              <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
                Premium <span className="text-blue-300">Living Spaces</span>
              </h1>
              <p className="text-lg md:text-xl mb-8 max-w-xl text-white/90">
                Explore modern apartments and stylish city living options
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/listings">
                  <button className="bg-white text-blue-900 px-8 py-3 rounded-full font-semibold hover:bg-blue-50 transition-all shadow-lg">
                    Browse Properties
                  </button>
                </Link>
                
              </div>
            </div>
          </div>

          {/* Slide 3 */}
          <div className="relative h-[90vh]">
            <img
              src="https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1600&q=80"
              alt="Luxury Villa"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/50"></div>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
              <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
                Luxury <span className="text-blue-300">Villas</span>
              </h1>
              <p className="text-lg md:text-xl mb-8 max-w-xl text-white/90">
                Experience comfort and elegance in our premium villas
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/listings">
                  <button className="bg-white text-blue-900 px-8 py-3 rounded-full font-semibold hover:bg-blue-50 transition-all shadow-lg">
                    Browse Properties
                  </button>
                </Link>
                
              </div>
            </div>
          </div>
        </Slider>
      </section>

      {/* Search Bar */}
      <div className="w-full px-4 sm:px-6 -mt-16 relative z-10">
        <div className="w-full max-w-6xl mx-auto bg-white rounded-2xl p-6 shadow-xl">
          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <Dropdown
              options={rentOptions}
              placeholder="All Types"
              value={selectedRentType}
              onChange={(value) => setSelectedRentType(value)}
              leftIcon={
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
              }
              className="w-full sm:flex-1"
            />
            <Dropdown
              options={houseOptions}
              placeholder="All Properties"
              value={selectedHouseType}
              onChange={(value) => setSelectedHouseType(value)}
              leftIcon={
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                </svg>
              }
              className="w-full sm:flex-1"
            />
            <Dropdown
              options={locationOptions}
              placeholder="All Locations"
              value={selectedLocation}
              onChange={(value) => setSelectedLocation(value)}
              leftIcon={
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
              }
              className="w-full sm:flex-1"
            />
            <Button 
              variant="primary" 
              className="w-full sm:w-auto px-6 py-3 text-sm font-semib极速赛车开奖直播 极速赛车开奖结果 old rounded-xl"
              onClick={handleSearch}
            >
              Find Property
            </Button>
          </div>
        </div>
      </div>

      {/* What We Do Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-blue-600 font-semibold uppercase tracking-wider">
              Our Services
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-4">
              What We Do
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-indigo-600 mx-auto"></div>
            <p className="text-gray-600 mt-6 max-w-2xl mx-auto text-lg">
              Comprehensive real estate services tailored to your unique needs
              and aspirations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service) => (
              <div key={service.id} className={`${service.bgColor} ${service.shadow || ''} rounded-2xl p-8 text-center border border-gray-100 hover:shadow-xl transition-all duration-300`}>
                <div className="mb-6 text-blue-600 bg-blue-100 p-5 rounded-2xl inline-flex">
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    className="w-10 h-10" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                  >
                    {service.iconPath}
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-4 text-gray-900">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

   
      {/* Featured Properties */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <span className="text-blue-600 font-semibold uppercase tracking-wider">
              Premium Selection
            </span>
            <h2 className="text-4极速赛车开奖直播 极速赛车开奖结果 xl md:text-5xl font-bold text-gray-900 mt-2 mb-4">
              Featured Properties
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-indigo-600 mx-auto"></div>
            <p className="text-gray-600 mt-6 max-w-2xl mx-auto text-lg">
              Explore our handpicked selection of exceptional properties
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>

          <div className="text-center mt-16">
            <Link to="/listings">
              <button className="bg-gradient-to-r from-blue-900 to-indigo-700 text-white px-10 py-4 rounded-full font-semibold hover:from-blue-700 hover:to-indigo-800 transition-all shadow-lg">
                View All Properties
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Start Your Journey Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Start Your Journey Today!
          </h2>
          <p className="text-gray-600 mb-8 text-lg">
            Create a profile in seconds and find your ideal home.
          </p>
          
          <div className="flex flex-col lg:flex-row gap-4 items-stretch mb-12">
            <EditText
              placeholder="Enter Your Name"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              className="flex-1"
            />
            <EditText
              placeholder="Enter Your Location"
              value={userLocation}
              onChange={(e) => setUserLocation(e.target.value)}
              className="flex-1"
            />
            <Button 
              variant="primary" 
              className="px-6 py-3 text-sm font-semibold rounded-xl"
              onClick={() => {}}
            >
              Continue
            </Button>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-gradient-to-br from-blue-900 to-indigo-900 text-white relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <span className="text-blue-300 font-semibold uppercase tracking-wider">
              Stay Informed
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-6">
              Find Your Dream Property
            </h2>
            <p className="text-xl mb-10 opacity-90 max-w-2xl mx-auto">
              Get the latest property updates and market insights directly to
              your inbox
            </p>

            <div className="flex flex-col sm:flex-row justify-center max-w-2xl mx-auto bg-white bg-opacity-10 backdrop-blur-lg rounded-full p-1">
              <input
                type="email"
                placeholder="Enter your email address"
                className="px-6 py-4 bg-transparent border-0 text-white placeholder-blue-200 focus:ring-0 flex-grow rounded-full sm:rounded-r-none"
              />
              <button className="bg-white text-blue-900 px-8 py-4 font-semibold rounded-full sm:rounded-l-none mt-4 sm:mt-0 hover:bg-blue-50 transition-colors whitespace-nowrap">
                Subscribe Now
              </button>
            </div>

            <p className="text-sm mt-6 opacity-75">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;