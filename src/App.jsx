import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from './components/Navbar';
import ProductList from './components/ProductList';
import ProductDetail from './components/ProductDetail';
import CategoryFilter from './components/CategoryFilter';
import PriceFilter from './components/PriceFilter';


function App() {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [categories, setCategories] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState([0, Infinity]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const BASE_URL = 'https://fakeapi.net';

  // Fetch products
  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const productsRes = await axios.get(`${BASE_URL}/products`);
        const fetchedProducts = productsRes.data.data;

        setProducts(fetchedProducts);
        setFilteredProducts(fetchedProducts);

        const uniqueCategories = ['all', ...new Set(fetchedProducts.map(p => p.category))];
        setCategories(uniqueCategories);
      } catch (err) {
        console.error('Error fetching data:', err);
        setError('Failed to load products. Please try again later.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  // Apply filters
  useEffect(() => {
    let currentFiltered = products;

    if (selectedCategory !== 'all') {
      currentFiltered = currentFiltered.filter(product => product.category === selectedCategory);
    }

    currentFiltered = currentFiltered.filter(product =>
      product.price >= priceRange[0] && product.price <= priceRange[1]
    );

    setFilteredProducts(currentFiltered);
  }, [products, selectedCategory, priceRange]);

  // Fetch single product details and reviews
  const handleProductClick = async (productId) => {
    setIsLoading(true);
    setError(null);
    try {
      const productDetailRes = await axios.get(`${BASE_URL}/products/${productId}`);
      const productDetails = productDetailRes.data;

      const reviewsRes = await axios.get(`${BASE_URL}/reviews`);
      const productReviews = reviewsRes.data.data.filter(review => review.productId === productId);

      setSelectedProduct({ ...productDetails, reviews: productReviews });
    } catch (err) {
      console.error('Error fetching product details or reviews:', err);
      setError('Failed to load product details. Please try again.');
      setSelectedProduct(null);
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackToList = () => setSelectedProduct(null);
  const handleCategoryChange = (category) => setSelectedCategory(category);
  const handlePriceChange = (min, max) => setPriceRange([min, max]);

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      <Navbar />
      <div className="container mx-auto p-4">
        <h1 className="text-4xl font-bold text-center mb-10 text-blue-800">Explore Our Shop</h1>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-6" role="alert">
            <strong className="font-bold">Error!</strong>
            <span className="block sm:inline ml-2">{error}</span>
          </div>
        )}

        {!selectedProduct ? (
          <>
            <div className="flex flex-col md:flex-row gap-6 mb-8 bg-white p-6 rounded-lg shadow-md">
              <CategoryFilter
                categories={categories}
                onCategoryChange={handleCategoryChange}
                selectedCategory={selectedCategory}
              />
              <PriceFilter
                onPriceChange={handlePriceChange}
                currentPriceRange={priceRange}
              />
            </div>

            {isLoading && filteredProducts.length === 0 ? (
              <div className="text-center py-10">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
                <p className="text-xl text-gray-700">Loading products...</p>
              </div>
            ) : (
              <ProductList products={filteredProducts.slice(0, 10)} onProductClick={handleProductClick} />
            )}
          </>
        ) : (
          <ProductDetail product={selectedProduct} onBack={handleBackToList} />
        )}
      </div>
    </div>
  );
}

export default App;
