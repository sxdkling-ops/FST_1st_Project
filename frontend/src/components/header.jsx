import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
  const cartCount = 2; // Example cart count

  return (
    <header className="bg-white shadow-md py-4 px-6">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <h1 className="text-2xl font-bold text-indigo-600">ShopEase</h1>

        {/* Navigation */}
        <nav className="flex space-x-6 text-gray-700 font-medium">
          <Link to="/home" className="hover:text-indigo-600 transition">
            Home
          </Link>
          <Link
            to="/best-products"
            className="hover:text-indigo-600 transition"
          >
            Shop
          </Link>
          <Link to="/contact" className="hover:text-indigo-600 transition">
            Contact
          </Link>
        </nav>

        {/* Cart */}
        <div className="relative cursor-pointer">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="w-7 h-7 text-gray-700 hover:text-indigo-600 transition"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M2.25 3h1.5l1.35 9.45a2.25 2.25 0 002.25 2.05h9.9a2.25 2.25 0 002.25-2.05L20.25 6H6"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 21a1.5 1.5 0 100-3 1.5 1.5 0 000 3zm9 0a1.5 1.5 0 100-3 1.5 1.5 0 000 3z"
            />
          </svg>
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-semibold px-1.5 py-0.5 rounded-full">
              {cartCount}
            </span>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
