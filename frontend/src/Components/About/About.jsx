import React from "react";

const About = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 md:px-8 py-10 bg-white shadow-xl rounded-xl mt-10">
      <h1 className="text-4xl md:text-5xl font-extrabold text-center text-blue-600 tracking-wide mb-10">
        About Us
      </h1>
      <section className="mb-10">
        <h2 className="text-2xl md:text-3xl font-semibold text-blue-500 mb-4">
          Our Mission
        </h2>
        <p className="text-gray-800 text-lg leading-relaxed">
          At <strong>[Your Company Name]</strong>, our mission is to provide
          safe, clean, and reliable water treatment and distribution solutions.
          We believe access to clean water is a fundamental human right, and we
          strive to make a difference through sustainable and efficient
          innovations.
        </p>
      </section>
      <section className="mb-10">
        <h2 className="text-2xl md:text-3xl font-semibold text-blue-500 mb-4">
          Who We Are
        </h2>
        <p className="text-gray-800 text-lg leading-relaxed">
          Established in <strong>[Year]</strong>,{" "}
          <strong>[Your Company Name]</strong> has become a leader in water
          treatment and distribution. Our team of professionals is committed to
          sustainability, protecting water resources, and improving public
          health through innovative solutions.
        </p>
      </section>
      <section className="mb-10">
        <h2 className="text-2xl md:text-3xl font-semibold text-blue-500 mb-4">
          What We Do
        </h2>
        <ul className="space-y-3 text-gray-800 text-lg leading-relaxed">
          <li>
            💧 <strong>Water Purification:</strong> Advanced technology to
            remove contaminants for safe drinking water.
          </li>
          <li>
            ♻️ <strong>Wastewater Treatment:</strong> Efficient processes to
            treat and recycle wastewater responsibly.
          </li>
          <li>
            🚰 <strong>Distribution Systems:</strong> Ensuring reliable access
            to clean water through well-designed networks.
          </li>
          <li>
            🛠️ <strong>Consultation and Support:</strong> Expert guidance for
            optimizing water management practices.
          </li>
        </ul>
      </section>
      <section className="mb-10">
        <h2 className="text-2xl md:text-3xl font-semibold text-blue-500 mb-4">
          Commitment to Sustainability
        </h2>
        <p className="text-gray-800 text-lg leading-relaxed">
          At <strong>[Your Company Name]</strong>, we embrace sustainable
          practices to minimize waste, conserve energy, and promote responsible
          water usage. Our solutions align with regulatory standards and
          contribute to a healthier environment for future generations.
        </p>
      </section>
      <section className="mb-10">
        <h2 className="text-2xl md:text-3xl font-semibold text-blue-500 mb-4">
          Our Core Values
        </h2>
        <ul className="space-y-3 text-gray-800 text-lg leading-relaxed">
          <li>
            🤝 <strong>Integrity:</strong> Transparency and honesty in all
            dealings.
          </li>
          <li>
            🌟 <strong>Quality:</strong> Delivering top-tier services and
            products.
          </li>
          <li>
            💡 <strong>Innovation:</strong> Continuously improving processes
            with new ideas.
          </li>
          <li>
            🌍 <strong>Community:</strong> Supporting and uplifting local
            initiatives.
          </li>
        </ul>
      </section>
      <section className="text-center">
        <h2 className="text-2xl md:text-3xl font-semibold text-blue-500 mb-4">
          Join Us in Making a Difference
        </h2>
        <p className="text-gray-800 text-lg leading-relaxed mb-6">
          As we continue growing, we invite you to be part of our mission.
          Whether you're a community leader, business owner, or an individual
          passionate about water sustainability, we welcome your support.
        </p>
        <button className="bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-blue-700 shadow-md transition-all duration-300">
          Contact Us
        </button>
      </section>
    </div>
  );
};

export default About;
