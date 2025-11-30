import React from 'react';

const BookingSection: React.FC<{ price: number }> = ({ price }) => {
  return (
    <div className="bg-white p-6 shadow-xl border rounded-xl sticky top-24">
      <div className="flex justify-between items-end mb-4">
        <div>
          <span className="text-xl font-bold">${price}</span>
          <span className="text-gray-500 text-sm"> /night</span>
        </div>
      </div>

      <div className="border rounded-lg overflow-hidden mb-4">
        <div className="flex border-b">
          <div className="w-1/2 p-2 border-r">
            <label className="block text-xs font-bold uppercase text-gray-700">Check-in</label>
            <input type="date" className="w-full text-sm outline-none cursor-pointer" />
          </div>
          <div className="w-1/2 p-2">
            <label className="block text-xs font-bold uppercase text-gray-700">Check-out</label>
            <input type="date" className="w-full text-sm outline-none cursor-pointer" />
          </div>
        </div>
      </div>

      <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition-colors mb-4">
        Reserve now
      </button>

      <div className="flex justify-between items-center text-sm text-gray-600 mt-2">
        <p className="underline">Total payment</p>
        {/* Note: logic for dates * price should go here in a real app */}
        <strong>${price * 7}</strong>
      </div>
    </div>
  );
};

export default BookingSection;




