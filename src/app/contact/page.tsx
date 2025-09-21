"use client";
import React from "react";

const Contact: React.FC = () => {
  return (
    <section className="min-h-screen bg-gray-50 py-16 px-8">
      <h1 className="text-4xl font-bold text-center mb-12">Get in Touch</h1>
      <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
        {/* Info Section */}
        <div className="flex flex-col justify-center">
          <h2 className="text-2xl font-semibold mb-4">Contact Information</h2>
          <p className="text-gray-600 mb-2">📍 Lahore, Pakistan</p>
          <p className="text-gray-600 mb-2">📞 +92 300 1234567</p>
          <p className="text-gray-600">📧 info@mybrand.com</p>
        </div>

        {/* Form Section */}
        <form className="bg-white p-6 rounded-xl shadow-lg flex flex-col gap-4">
          <input
            type="text"
            placeholder="Your Name"
            className="border p-3 rounded-lg"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="border p-3 rounded-lg"
          />
          <textarea
            placeholder="Your Message"
            rows={4}
            className="border p-3 rounded-lg"
          />
          <button
            type="submit"
            className="bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
