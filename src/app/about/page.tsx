"use client";
import React from "react";

const About: React.FC = () => {
  return (
    <section className="min-h-screen bg-gray-100 py-16 px-8">
      <h1 className="text-4xl font-bold text-center mb-12">About Us</h1>
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        <div className="bg-white shadow-lg p-6 rounded-xl text-center">
          <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
          <p className="text-gray-600">
            To build simple, scalable and elegant digital solutions for everyone.
          </p>
        </div>
        <div className="bg-white shadow-lg p-6 rounded-xl text-center">
          <h2 className="text-2xl font-bold mb-4">Our Vision</h2>
          <p className="text-gray-600">
            To empower developers and businesses with modern technologies.
          </p>
        </div>
        <div className="bg-white shadow-lg p-6 rounded-xl text-center">
          <h2 className="text-2xl font-bold mb-4">Our Values</h2>
          <p className="text-gray-600">
            Creativity, simplicity, and professionalism in every project.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
