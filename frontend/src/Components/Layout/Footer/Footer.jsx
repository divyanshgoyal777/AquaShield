import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[#023347] text-white py-8 mt-24">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 text-center md:text-left">
          <div>
            <h2 className="text-2xl font-bold">AquaShield</h2>
            <p className="mt-3 text-gray-300 text-sm leading-relaxed">
              Smart Water Purification & Distribution System for a healthier
              life.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
            <ul className="space-y-2 text-gray-300">
              {[
                { name: "Home", path: "/" },
                { name: "About Us", path: "/about" },
                { name: "Dashboard", path: "/dashboard" },
              ].map((item, index) => (
                <li key={index}>
                  <Link
                    to={item.path}
                    className="hover:text-[#2a8e9e] transition-all duration-300"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-3">Get in Touch</h3>
            <p className="text-gray-300 text-sm">📍 New Delhi, India</p>
            <p className="text-gray-300 text-sm">📞 +91 9999 XXXXX</p>
            <p className="text-gray-300 text-sm">✉ support@aquashield.com</p>
          </div>
        </div>
        <div className="text-center mt-10 text-gray-400 text-sm border-t border-gray-600 pt-5">
          © 2025 AquaShield. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
