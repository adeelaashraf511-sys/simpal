"use client";
import React from "react";

const Home: React.FC = () => {
  return (
    <section
      className="h-screen bg-cover bg-center flex items-center justify-center text-center text-white"
      style={{ backgroundImage: "url('https://via.placeholder.com/1200x800')" }}
    >
      <div className="bg-black/50 p-10 rounded-xl">
        <h1 className="text-6xl font-extrabold mb-6">Welcome to MyBrand</h1>
        <p className="text-xl mb-6">
          A modern website built with Next.js 15, TypeScript & Tailwind CSS
        </p>
        <button className="px-6 py-3 bg-blue-600 rounded-lg hover:bg-blue-700">
          Explore More
        </button>
      </div>
    </section>
  );
};

export default Home;
