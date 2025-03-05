import React from 'react'

const About = () => {
  return (
    <div className="max-w-4xl mx-auto p-6 bg-white shadow-lg rounded-lg">
    <h1 className="text-5xl font-bold text-center text-blue-600 mb-8">About Us</h1>

    <section className="mb-8">
      <h2 className="text-3xl font-semibold text-blue-500 mb-4">Our Mission</h2>
      <p className="text-gray-700 text-lg leading-relaxed">
        At <strong>[Your Company Name]</strong>, our mission is to provide safe, clean, and reliable water treatment and distribution solutions to communities and industries. We believe that access to clean water is a fundamental human right, and we are committed to ensuring that every drop counts. Our goal is to enhance the quality of life for all by delivering innovative water solutions that are sustainable and efficient.
      </p>
    </section>

    <section className="mb-8">
      <h2 className="text-3xl font-semibold text-blue-500 mb-4">Who We Are</h2>
      <p className="text-gray-700 text-lg leading-relaxed">
        Founded in <strong>[Year]</strong>, <strong>[Your Company Name]</strong> has grown to become a leader in the water treatment and distribution industry. Our team of experienced professionals is dedicated to delivering innovative solutions that meet the highest standards of quality and safety. With a focus on sustainability, we strive to protect our water resources while enhancing the health and well-being of the communities we serve.
      </p>
    </section>

    <section className="mb-8">
      <h2 className="text-3xl font-semibold text-blue-500 mb-4">What We Do</h2>
      <ul className="list-disc list-inside text-gray-700 text-lg leading-relaxed">
        <li>💧 <strong>Water Purification:</strong> Utilizing advanced technologies to remove contaminants and ensure the highest quality of drinking water.</li>
        <li>♻️ <strong>Wastewater Treatment:</strong> Implementing effective processes to treat and recycle wastewater, minimizing environmental impact.</li>
        <li>🚰 <strong>Distribution Systems:</strong> Designing and maintaining efficient water distribution networks that ensure reliable access to clean water for all.</li>
        <li>🛠️ <strong>Consultation and Support:</strong> Offering expert advice and support to help municipalities and businesses optimize their water management practices.</li>
      </ul>
    </section>

    <section className="mb-8">
      <h2 className="text-3xl font-semibold text-blue-500 mb-4">Our Commitment to Sustainability</h2>
      <p className="text-gray-700 text-lg leading-relaxed">
        At <strong>[Your Company Name]</strong>, we understand the importance of protecting our planet's water resources. We are committed to sustainable practices that reduce waste, conserve energy, and promote the responsible use of water. Our innovative solutions not only meet regulatory standards but also contribute to a healthier environment for future generations. We believe in a circular economy where water is treated as a precious resource, and we work tirelessly to ensure its preservation.
      </p>
    </section>

    <section className="mb-8">
      <h2 className="text-3xl font-semibold text-blue-500 mb-4">Our Values</h2>
      <ul className="list-disc list-inside text-gray-700 text-lg leading-relaxed">
        <li>🤝 <strong>Integrity:</strong> We operate with transparency and honesty in all our dealings.</li>
        <li>🌟 <strong>Quality:</strong> We are dedicated to delivering the highest quality services and products.</li>
        <li>💡 <strong>Innovation:</strong> We embrace new technologies and ideas to improve our processes and solutions.</li>
        <li>🌍 <strong>Community:</strong> We believe in giving back to the communities we serve and supporting local initiatives.</li>
      </ul>
    </section>

    <section>
      <h2 className="text-3xl font-semibold text-blue-500 mb-4">Join Us in Making a Difference</h2>
      <p className="text-gray-700 text-lg leading-relaxed mb-4">
        As we continue to grow and evolve, we invite you to join us on our journey to provide safe and sustainable water solutions. Whether you are a community leader, a business owner, or an individual passionate
      </p>
      <button className="bg-blue-500 text-white font-semibold py-2 px-4 rounded hover:bg-blue-600 transition duration-200">Contact Us</button>
    </section>
  </div>
  )
}

export default About
