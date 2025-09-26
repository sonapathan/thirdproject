import React, { useState, useEffect } from 'react';

function PriceFilter({ onPriceChange, currentPriceRange }) {
  const [minPrice, setMinPrice] = useState(currentPriceRange[0]);
  const [maxPrice, setMaxPrice] = useState(currentPriceRange[1]);

  // Update local state when currentPriceRange prop changes (e.g., on initial load or if parent resets)
  useEffect(() => {
    setMinPrice(currentPriceRange[0]);
    setMaxPrice(currentPriceRange[1]);
  }, [currentPriceRange]);

  const handleMinChange = (e) => {
    const value = parseFloat(e.target.value);
    setMinPrice(isNaN(value) ? 0 : value);
  };

  const handleMaxChange = (e) => {
    const value = parseFloat(e.target.value);
    setMaxPrice(isNaN(value) ? Infinity : value); // Use Infinity for max price if empty
  };

  const applyPriceFilter = () => {
    // Ensure min is not greater than max
    if (minPrice > maxPrice) {
      alert("Minimum price cannot be greater than maximum price.");
      return;
    }
onPriceChange(minPrice, maxPrice);
  };

  return (
    <div className="w-full md:w-1/2">
      <label className="block text-lg font-medium text-gray-700 mb-2">
        Filter by Price:
      </label>
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-2 items-start sm:items-center">
        <input
          type="number"
          placeholder="Min Price"
          className="w-full sm:w-28 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-gray-700"
          value={minPrice === 0 ? '' : minPrice} // Display empty string if 0, for better UX
          onChange={handleMinChange}
          min="0"
        />
        <span className="text-gray-600 hidden sm:block">-</span>
        <input
          type="number"
          placeholder="Max Price"
          className="w-full sm:w-28 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-gray-700"
          value={maxPrice === Infinity ? '' : maxPrice} // Display empty string if Infinity
          onChange={handleMaxChange}
          min="0"
        />
        <button
          onClick={applyPriceFilter}
          className="w-full sm:w-auto px-5 py-2 bg-purple-500 text-white rounded-md hover:bg-purple-600 transition-colors duration-300 shadow-md"
        >
          Apply Filter
        </button>
      </div>
          </div>
  );
}

export default PriceFilter;

