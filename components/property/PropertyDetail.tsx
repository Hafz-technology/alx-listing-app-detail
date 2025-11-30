import React from "react";
import { PropertyProps } from "@/interfaces/index";
import BookingSection from "./BookingSection";
import ReviewSection from "./ReviewSection";

const PropertyDetail: React.FC<{ property: PropertyProps }> = ({ property }) => {
  return (
    <div className="container mx-auto p-6 max-w-7xl">
      {/* Header Section */}
      <h1 className="text-3xl md:text-4xl font-bold mb-4">{property.name}</h1>
      <div className="flex items-center space-x-2 text-sm text-gray-600 mb-6">
        <span className="text-yellow-500 font-bold">★ {property.rating}</span>
        <span>•</span>
        <span>{property.address.city}, {property.address.country}</span>
      </div>

      {/* Image Grid - Main image + placeholder grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 rounded-xl overflow-hidden mb-8 h-[400px]">
        {/* Main Image */}
        <div className="h-full">
            <img 
              src={property.image} 
              alt={property.name} 
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" 
            />
        </div>
        {/* Sub Images Grid (Placeholder logic) */}
        <div className="grid grid-cols-2 gap-2 h-full">
            <img src={property.image} alt="Detail 1" className="w-full h-full object-cover" />
            <img src={property.image} alt="Detail 2" className="w-full h-full object-cover" />
            <img src={property.image} alt="Detail 3" className="w-full h-full object-cover" />
            <img src={property.image} alt="Detail 4" className="w-full h-full object-cover" />
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="flex flex-col md:flex-row gap-12">
        
        {/* Left Column: Description, Amenities, Reviews */}
        <div className="w-full md:w-2/3">
          {/* Description Section */}
          <div className="border-b pb-6 mb-6">
            <h2 className="text-2xl font-semibold mb-4">About this place</h2>
            <p className="text-gray-700 leading-relaxed">{property.description}</p>
          </div>

          {/* Amenities Section */}
          <div className="border-b pb-6 mb-6">
            <h2 className="text-2xl font-semibold mb-4">What this place offers</h2>
            <ul className="grid grid-cols-2 gap-y-2">
              {property.category.map((amenity, index) => (
                <li key={index} className="flex items-center text-gray-600">
                  <span className="mr-2">✓</span> {amenity}
                </li>
              ))}
            </ul>
          </div>

          {/* Review Section Integration */}
          <ReviewSection reviews={property.reviews} />
        </div>

        {/* Right Column: Booking Section */}
        <div className="w-full md:w-1/3">
          <BookingSection price={property.price} />
        </div>
      </div>
    </div>
  );
};

export default PropertyDetail;





