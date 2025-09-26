// src/components/FilterForm.jsx
import { useState } from "react";

const FilterForm = ({ onFilter }) => {
  const [category, setCategory] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onFilter({ category, minPrice, maxPrice });
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6 flex flex-wrap gap-4">
      <input type="text" placeholder="Category" value={category} onChange={(e) => setCategory(e.target.value)} className="p-2 border rounded" />
      <input type="number" placeholder="Min Price" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} className="p-2 border rounded" />
      <input type="number" placeholder="Max Price" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} className="p-2 border rounded" />
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-700">Filter</button>
    </form>
  );
};

export default FilterForm;
