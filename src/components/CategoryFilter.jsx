import React from 'react';
import App from '../App';
function CategoryFilter({ categories, onCategoryChange, selectedCategory }) {
  return (
    <div className="w-full md:w-1/2 mb-4 md:mb-0">
      <label htmlFor="category-select" className="block text-lg font-medium text-gray-700 mb-2">
        Filter by Category:
      </label>
      <select
        id="category-select"
        className="block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm appearance-none bg-white pr-8 cursor-pointer" // Added appearance-none and pr-8 for custom arrow
        value={selectedCategory}
        onChange={(e) => onCategoryChange(e.target.value)}
      >
        {categories.map((category) => (
          <option key={category} value={category}>
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </option>
        ))}
      </select>
    </div>
  );
}

export default CategoryFilter;
