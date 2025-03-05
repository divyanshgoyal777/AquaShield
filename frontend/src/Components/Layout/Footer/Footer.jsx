import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-[#023347] text-white py-10 mt-24">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between">
          {/* Brand Section */}
          <div className="mb-6 md:mb-0">
            <h2 className="text-xl font-bold">Aquaguard – Pure Water, Healthy Life</h2>
          </div>

          {/* Quick Links Section */}
          <div className="mb-6 md:mb-0">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <ul className="mt-2 space-y-1">
              <li><a href="#" className="hover:underline">About Us</a></li>
              <li><a href="#" className="hover:underline">Our Products</a></li>
              <li><a href="#" className="hover:underline">Support</a></li>
              <li><a href="#" className="hover:underline">Contact Us</a></li>
              <li><a href="#" className="hover:underline">FAQs</a></li>
              <li><a href="#" className="hover:underline">Privacy Policy</a></li>
              <li><a href="#" className="hover:underline">Terms & Conditions</a></li>
            </ul>
          </div>

          {/* Contact Section */}
          <div className="mb-6 md:mb-0">
            <h3 className="text-lg font-semibold">Contact Us</h3>
            <p className="mt-2">📍 123, Aqua Street, New Delhi, India</p>
            <p>📞 +91 98765 43210</p>
            <p>✉ support@aquaguard.com</p>
          </div>

          {/* Social Media Section */}
          <div className="mb-6 md:mb-0">
            <h3 className="text-lg font-semibold">Follow Us</h3>
            <p className="mt-2">🔹 <a href="#" className="hover:underline">Facebook</a> | <a href="#" className="hover:underline">Twitter</a> | <a href="#" className="hover:underline">Instagram</a> | <a href="#" className="hover:underline">LinkedIn</a></p>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="text-center mt-6">
          <p>© 2025 Aquaguard. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
