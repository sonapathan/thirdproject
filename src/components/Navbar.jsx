import React, { useState } from 'react';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false); // State for mobile menu toggle

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg p-4 mb-8">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo/Shop Title */}
        <a href="/" className="text-white text-3xl font-extrabold tracking-wide">
          🛍 MyShop
        </a>

        {/* Mobile menu button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-white focus:outline-none focus:ring-2 focus:ring-white rounded-md p-2"
            aria-label="Toggle navigation"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
              )}
            </svg>
          </button>
        </div>
         {/* Desktop Navigation Links */}
        <div className="hidden md:flex space-x-8">
          <a href="#" className="text-white hover:text-blue-200 text-lg font-medium transition-colors duration-300">
            Home
          </a>
          <a href="#" className="text-white hover:text-blue-200 text-lg font-medium transition-colors duration-300">
            Products
          </a>
          <a href="#" className="text-white hover:text-blue-200 text-lg font-medium transition-colors duration-300">
            Categories
          </a>
          <a href="#" className="text-white hover:text-blue-200 text-lg font-medium transition-colors duration-300">
            Contact
          </a>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isOpen && (
        <div className="md:hidden mt-4 bg-blue-700 rounded-md py-2">
          <a
            href="#"
            className="block text-white px-4 py-2 hover:bg-blue-800 transition-colors duration-300"
            onClick={() => setIsOpen(false)}
          >
            Home
          </a>
          <a
            href="#"
            className="block text-white px-4 py-2 hover:bg-blue-800 transition-colors duration-300"
            onClick={() => setIsOpen(false)}
          >
            Products
          </a>
          <a
            href="#"
            className="block text-white px-4 py-2 hover:bg-blue-800 transition-colors duration-300"
            onClick={() => setIsOpen(false)}
          >
            Categories
          </a>
          <a
            href="#"
            className="block text-white px-4 py-2 hover:bg-blue-800 transition-colors duration-300"
            onClick={() => setIsOpen(false)}
          >
            Contact
          </a>
        </div>
      )}
    </nav>
  );
}

export default Navbar;



