import { Review } from "@/interfaces/index";
import React from "react";

const ReviewSection: React.FC<{ reviews: Review[] }> = ({ reviews }) => {
  return (
    <div className="mt-8">
      <h3 className="text-2xl font-semibold mb-4">Reviews</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reviews.map((review, index) => (
          <div key={index} className="border p-4 rounded-lg bg-gray-50">
            <div className="flex items-center mb-2">
              <img 
                src={review.avatar} 
                alt={review.name} 
                className="w-12 h-12 rounded-full mr-4 object-cover" 
              />
              <div>
                <p className="font-bold">{review.name}</p>
                <p className="text-yellow-500 text-sm">{'★'.repeat(review.rating)}</p>
              </div>
            </div>
            <p className="text-gray-600 text-sm">{review.comment}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReviewSection;



