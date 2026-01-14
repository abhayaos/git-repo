import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaGithub, FaPlus, FaBell, FaUserCircle } from "react-icons/fa";

function Navbar() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const closeDropdown = () => {
    setIsDropdownOpen(false);
  };

  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between sticky top-0 z-50">
      {/* Left Section */}
      <div className="flex items-center gap-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <FaGithub className="text-3xl text-gray-800" />
          <span className="text-xl font-semibold text-gray-800">
            AbhayaHub
          </span>
        </Link>

        {/* Search Bar */}
        <div className="hidden md:flex">
          <input
            type="text"
            placeholder="Search or jump to..."
            className="w-64 bg-gray-100 text-gray-700 px-3 py-1.5 rounded-md border border-gray-200 focus:outline-none focus:ring-1 focus:ring-gray-400"
          />
        </div>

        {/* Nav Links */}
        <ul className="hidden md:flex items-center gap-5 text-sm font-medium text-gray-700">
          <li><Link to="/vault" className="hover:text-black">Vault</Link></li>
        </ul>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-5">
        <button className="hidden md:flex items-center gap-1 text-gray-700 hover:text-black">
          <FaPlus />
          <span className="text-sm">New</span>
        </button>

        <FaBell className="text-xl text-gray-700 hover:text-black cursor-pointer" />

        <div className="relative" ref={dropdownRef}>
          <FaUserCircle 
            className="text-2xl text-gray-700 hover:text-black cursor-pointer" 
            onClick={toggleDropdown}
          />
          {/* Dropdown */}
          <div className={`absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-50 transition-all duration-200 ${isDropdownOpen ? 'block' : 'hidden'}`}>
            <Link
              to="/profile"
              className="block px-4 py-2 text-sm hover:bg-gray-100 text-gray-700"
              onClick={closeDropdown}
            >
              Your profile
            </Link>
            <Link
              to="/settings"
              className="block px-4 py-2 text-sm hover:bg-gray-100 text-gray-700"
              onClick={closeDropdown}
            >
              Settings
            </Link>
            <hr className="my-1" />
            <button
              className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100 text-gray-700"
              onClick={() => {
                closeDropdown();
                alert('Sign out functionality would go here');
              }}
            >
              Sign out
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
