import React from "react";
import { FaHandHoldingWater } from "react-icons/fa";
import { LuVegan } from "react-icons/lu";
import {
  RiCopperCoinFill,
  RiNumber1,
  RiNumber2,
  RiNumber3,
  RiNumber4,
} from "react-icons/ri";
import Photo from "../../../public/photo.jpg";

const Home = () => {
  return (
    <div className="mt-20 px-6 sm:px-16">
      <div className="flex flex-col sm:flex-row justify-between items-center">
        <div className="w-full sm:w-[50%]">
          <h1 className="text-4xl sm:text-5xl font-bold leading-tight text-gray-800">
            AquaShield: Smart Water Purification and Distribution System
          </h1>
          <p className="mt-5 text-gray-600">
            Water mismanagement and contamination pose significant challenges to
            public health and daily life. Traditional water systems often lack
            real-time monitoring, leading to wastage, contamination, and supply
            shortages.
          </p>
        </div>
        <img
          src={Photo}
          alt="AquaShield"
          className="w-[80%] sm:w-[40%] rounded-2xl shadow-lg mt-5 sm:mt-0"
        />
      </div>

      <div className="bg-gradient-to-r from-blue-50 to-blue-50 py-16 mt-24 rounded-2xl px-8 shadow-lg">
        <h1 className="text-4xl font-extrabold text-center text-blue-900">
          Why Choose <span className="text-blue-600">AquaShield?</span>
        </h1>
        <p className="mt-6 text-gray-700 text-lg text-center max-w-3xl mx-auto leading-relaxed">
          AquaShield revolutionizes water purification with advanced{" "}
          <strong>RO, UV, and UF technology</strong>, ensuring
          <span className="text-blue-600 font-semibold">
            {" "}
            100% safe, healthy drinking water
          </span>{" "}
          while retaining
          <span className="text-blue-600 font-semibold">
            {" "}
            essential minerals
          </span>
          .
        </p>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              icon: "🦠",
              title: "99.9% Purification",
              desc: "Removes bacteria, viruses & heavy metals",
            },
            {
              icon: "🌊",
              title: "Smart Taste Adjuster",
              desc: "MTDS ensures better taste & balanced minerals",
            },
            {
              icon: "💧",
              title: "Advanced RO+UV+UF",
              desc: "Purification for all types of water sources",
            },
            {
              icon: "🏅",
              title: "Trusted & Certified",
              desc: "Recommended by IMA, trusted by millions",
            },
          ].map((feature, index) => (
            <div
              key={index}
              className="flex flex-col items-center bg-white p-6 rounded-xl shadow-md transform transition-all duration-300 hover:scale-105"
            >
              <span className="text-5xl">{feature.icon}</span>
              <h2 className="text-xl font-semibold text-gray-800 mt-3">
                {feature.title}
              </h2>
              <p className="text-gray-600 text-center mt-2">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-28">
        <h1 className="text-4xl font-semibold text-center text-gray-800">
          Our Water Purifiers
        </h1>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              icon: <FaHandHoldingWater size={50} className="text-blue-700" />,
              title: "RO Water Purifiers",
              desc: "Removes dissolved salts, heavy metals, and harmful chemicals.",
            },
            {
              icon: <LuVegan size={50} className="text-green-700" />,
              title: "UV Water Purifiers",
              desc: "Kills bacteria and viruses without altering essential minerals.",
            },
            {
              icon: <RiCopperCoinFill size={50} className="text-orange-700" />,
              title: "RO+UV+UF Purifiers",
              desc: "Combines RO, UV, and UF for complete water safety.",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="flex flex-col items-center bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition"
            >
              {item.icon}
              <h2 className="text-2xl font-semibold mt-3 text-gray-800">
                {item.title}
              </h2>
              <p className="text-center text-gray-600 mt-2">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-32 max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-10 transition-all duration-300 hover:shadow-xl">
        <h2 className="text-4xl text-center font-bold text-gray-900 mb-12">
          Features That Make a Difference
        </h2>
        <ul className="space-y-6">
          {[
            {
              icon: "🛡",
              title: "Multi-Stage Purification",
              desc: "RO, UV, and UF technologies ensure pure drinking water.",
            },
            {
              icon: "⚡",
              title: "Active Copper & Zinc Technology",
              desc: "Enhances immunity and improves water quality.",
            },
            {
              icon: "🌿",
              title: "Mineral Guard",
              desc: "Retains calcium & magnesium for better health.",
            },
            {
              icon: "💡",
              title: "Smart LED Indicators",
              desc: "Alerts for filter replacement & tank full status.",
            },
            {
              icon: "♻",
              title: "Energy-Saving Mode",
              desc: "Auto shut-off for power efficiency.",
            },
          ].map((feature, index) => (
            <li
              key={index}
              className="flex items-center bg-gray-100 p-4 rounded-xl shadow-sm transition-transform duration-300 hover:scale-105"
            >
              <span className="text-4xl mr-4">{feature.icon}</span>
              <div>
                <h3 className="text-lg font-semibold text-gray-800">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-blue-50 text-gray-800 p-8 rounded-lg shadow-lg mt-24 text-center">
        <h1 className="text-3xl sm:text-4xl font-bold mb-4">
          Why Safe Water Matters?
        </h1>
        <p className="mb-6 text-lg">
          🚨 Unsafe water can cause serious health issues like waterborne
          diseases and digestive problems. AquaShield’s advanced filtration
          ensures every sip is **pure, safe, and healthy**.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              icon: <RiNumber1 className="text-blue-700" />,
              text: "98% of households reported improved health after using AquaShield",
            },
            {
              icon: <RiNumber2 className="text-green-700" />,
              text: "India’s most trusted water purifier brand – Over 30 million customers",
            },
            {
              icon: <RiNumber3 className="text-orange-700" />,
              text: "Advanced filtration technology for pure water.",
            },
            {
              icon: <RiNumber4 className="text-purple-700" />,
              text: "Trusted by millions for safe drinking water.",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="flex items-center p-3 rounded-lg bg-white shadow-md"
            >
              {item.icon}
              <p className="text-gray-700 ml-3">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
