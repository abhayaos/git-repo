import React from 'react';
import { Link } from 'react-router-dom';
import { FaGithub, FaHome, FaSearch } from 'react-icons/fa';

function NotFound() {
  return (
    <div className="min-h-screen mt-5 bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-2xl text-center">
        {/* GitHub-like 404 Illustration */}
        <div className="mb-8">
          <div className="inline-block relative">
            <FaGithub className="text-8xl text-gray-300 opacity-50" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-6xl font-bold text-gray-400">404</span>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Page not found</h1>
          <p className="text-xl text-gray-600 mb-2">
            The page you're looking for doesn't exist or has been moved.
          </p>
          <p className="text-gray-500">
            We couldn't find the page you were looking for. It might have been removed, had its name changed, or is temporarily unavailable.
          </p>
        </div>

        {/* Search Box */}
        <div className="mb-8 max-w-md mx-auto">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FaSearch className="text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search AbhayaHub"
              className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
          >
            <FaHome className="mr-2" />
            Go to homepage
          </Link>
          
          <Link
            to="/vault"
            className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
          >
            <FaGithub className="mr-2" />
            Browse repositories
          </Link>
        </div>

        {/* Helpful Links */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Popular pages</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Link to="/profile" className="text-blue-600 hover:text-blue-800 hover:underline">
              Your profile
            </Link>
            <Link to="/settings" className="text-blue-600 hover:text-blue-800 hover:underline">
              Account settings
            </Link>
            <Link to="/echo" className="text-blue-600 hover:text-blue-800 hover:underline">
              Echo chat
            </Link>
            <Link to="/bitpersona" className="text-blue-600 hover:text-blue-800 hover:underline">
              BitPersona
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NotFound;