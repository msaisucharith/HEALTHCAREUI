"use client";

import { useState } from "react";

const cards = [
  {
    title: "Central Library",
    desc: "A modern library with digital resources, journals, and research facilities.",
  },
  {
    title: "Advanced Laboratories",
    desc: "State-of-the-art labs equipped with modern instruments and safety standards.",
  },
  {
    title: "Clinical Training",
    desc: "Hands-on clinical exposure guided by experienced healthcare professionals.",
  },
  {
    title: "Campus Facilities",
    desc: "Green campus with hostels, sports, and student wellness centers.",
  },
];

export default function FacilitySlider() {
  const [index, setIndex] = useState(0);

  const prev = () => {
    setIndex((prev) => (prev === 0 ? cards.length - 1 : prev - 1));
  };

  const next = () => {
    setIndex((prev) => (prev === cards.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-12 sm:py-20 bg-gradient-to-r from-[#143a5c] to-[#2b6aa0] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Badge */}
        <div className="flex justify-center mb-6">
          <span className="bg-white text-gray-800 px-4 py-2 rounded-full text-sm flex items-center gap-2">
            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
            Our Facility
          </span>
        </div>

        {/* Title */}
        <h2 className="text-center text-2xl sm:text-3xl md:text-4xl font-light mb-8 sm:mb-12">
          Empowering Future Healthcare Professionals
        </h2>

        {/* Slider */}
        <div className="relative">
          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {cards.map((card, i) => (
              <div
                key={i}
                className={`rounded-2xl p-6 min-h-[200px] sm:min-h-[260px] transition-all ${
                  i === index ? "bg-white text-gray-900" : "bg-white/10"
                }`}
              >
                <h3 className="text-xl font-semibold mb-4">{card.title}</h3>
                <p className="text-sm leading-relaxed">{card.desc}</p>

                <div className="mt-6">
                  <span className="inline-block h-[2px] w-10 bg-yellow-400"></span>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation */}
          <div className="absolute -top-12 sm:-top-20 right-0 flex gap-3">
            <button
              onClick={prev}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-yellow-400 text-black flex items-center justify-center"
            >
              ←
            </button>
            <button
              onClick={next}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white text-black flex items-center justify-center"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
