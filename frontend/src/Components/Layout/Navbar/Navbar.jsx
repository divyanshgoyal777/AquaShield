import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="py-4 px-6 sm:px-10 text-lg font-semibold bg-white shadow-md">
      <nav className="container mx-auto flex items-center justify-between">
        <Link to="/">
          <div className="text-2xl font-bold text-[#2a8e9e]">AquaShield</div>
        </Link>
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
        <div className="hidden sm:flex gap-3">
          <Link to="/login">
            <button className="hover:cursor-pointer border border-[#2a8e9e] px-5 py-2 rounded-2xl transition-all hover:bg-[#2a8e9e] hover:text-white">
              Login
            </button>
          </Link>
          <Link to="/signup">
            <button className="hover:cursor-pointer bg-[#2a8e9e] text-white px-5 py-2 rounded-2xl transition-all hover:bg-[#217583]">
              Sign up
            </button>
          </Link>
        </div>
        <button
          className="sm:hidden text-2xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <FiX /> : <FiMenu />}
        </button>
      </nav>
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
          <div className="mt-5 flex flex-col gap-3">
            <Link to="/login">
              <button className="border border-[#2a8e9e] w-full px-5 py-2 rounded-2xl transition-all hover:bg-[#2a8e9e] hover:text-white">
                Login
              </button>
            </Link>
            <Link to="/signup">
              <button className="bg-[#2a8e9e] text-white w-full px-5 py-2 rounded-2xl transition-all hover:bg-[#217583]">
                Sign up
              </button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
