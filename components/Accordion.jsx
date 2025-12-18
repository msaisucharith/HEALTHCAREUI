"use client";

import { useState } from "react";

const faqData = [
  {
    title: "Lorem ipsum odor amet, consectetuer adipiscing elit.",
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore Lorem ipsum dolor sit amet.",
  },
  {
    title: "Lorem ipsum odor amet, consectetuer adipiscing elit.",
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.",
  },
  {
    title: "Lorem ipsum odor amet, consectetuer adipiscing elit.",
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.",
  },
  {
    title: "Lorem ipsum odor amet, consectetuer adipiscing elit.",
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.",
  },
];

export default function Accordion() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (index) => {
    setOpenIndex(index === openIndex ? null : index);
  };

  return (
    <section className="py-12 sm:py-20 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto space-y-6">
        {faqData.map((item, index) => {
          const isOpen = openIndex === index;

          return (
            <div
              key={index}
              className={`rounded-2xl transition-all ${
                isOpen ? "bg-gray-100" : "bg-gray-200"
              }`}
            >
              {/* Header */}
              <button
                onClick={() => toggle(index)}
                className={`w-full flex items-center justify-between px-4 sm:px-8 py-4 sm:py-5 rounded-2xl text-left transition
                  ${isOpen ? "bg-blue-600 text-white" : "text-gray-700"}`}
              >
                <span className="text-lg font-medium">{item.title}</span>

                <span
                  className={`transform transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                >
                  ⌄
                </span>
              </button>

              {/* Content */}
              {isOpen && (
                <div className="px-8 py-6 text-gray-600 text-sm leading-relaxed">
                  {item.content}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
