import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="py-4 px-6 sm:px-10 text-lg font-semibold bg-white shadow-md">
      <nav className="container mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link to="/">
          <div className="text-2xl font-bold text-[#2a8e9e]">AquaShield</div>
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden sm:flex gap-10">
          {[
            { name: "Home", path: "/" },
            { name: "Dashboard", path: "/dashboard" },
            { name: "About", path: "/about" },
          ].map((item, index) => (
            <li key={index}>
              <Link
                to={item.path}
                className="cursor-pointer hover:text-[#2a8e9e] transition-all"
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="sm:hidden text-2xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <FiX /> : <FiMenu />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="sm:hidden mt-4 bg-white shadow-lg rounded-lg p-5">
          <ul className="flex flex-col items-center space-y-4">
            {[
              { name: "Home", path: "/" },
              { name: "Dashboard", path: "/dashboard" },
              { name: "About", path: "/about" },
            ].map((item, index) => (
              <li key={index}>
                <Link
                  to={item.path}
                  className="cursor-pointer text-gray-800 hover:text-[#2a8e9e] transition-all"
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;
