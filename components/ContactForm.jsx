"use client";

import { useState } from "react";

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  // ---------- Validation (Derived State) ----------
  const validate = () => {
    const errors = {};

    if (form.name.trim().length < 2) {
      errors.name = "Name must be at least 2 characters";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errors.email = "Enter a valid email address";
    }

    if (form.message.trim().length < 20) {
      errors.message = "Message must be at least 20 characters";
    }

    return errors;
  };

  const errors = validate();
  const isValid = Object.keys(errors).length === 0;

  // ---------- Handlers ----------
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValid) return;

    // Save to localStorage (demo)
    localStorage.setItem("contactSubmission", JSON.stringify(form));

    setSubmitted(true);
  };

  // ---------- Success UI ----------
  if (submitted) {
    return (
      <section className="py-12 sm:py-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-blue-900 to-blue-600 rounded-3xl p-12 sm:p-20 text-center text-white">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif mb-4">
            Thank you! 🎉
          </h2>
          <p className="text-lg">
            We have received your message and will contact you shortly.
          </p>
        </div>
      </section>
    );
  }

  // ---------- Form UI ----------
  return (
    <section className="py-12 sm:py-20 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto bg-gradient-to-r from-blue-900 to-blue-600 rounded-3xl p-8 sm:p-16">
        <h2 className="text-center text-white text-2xl sm:text-3xl md:text-4xl font-serif mb-10 sm:mb-14">
          Let’s Work Together To Shape A Brighter Future!
        </h2>
        ...
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {/* Name */}
          <div>
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={form.name}
              onChange={handleChange}
              className="w-full rounded-full px-4 sm:px-6 py-3 sm:py-4 outline-none"
            />
            {errors.name && (
              <p className="text-yellow-300 text-sm mt-2">{errors.name}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              className="w-full rounded-full px-4 sm:px-6 py-3 sm:py-4 outline-none"
            />
            {errors.email && (
              <p className="text-yellow-300 text-sm mt-2">{errors.email}</p>
            )}
          </div>

          {/* Message */}
          <div className="md:col-span-2">
            <textarea
              name="message"
              placeholder="Message"
              rows={4}
              value={form.message}
              onChange={handleChange}
              className="w-full rounded-3xl px-4 sm:px-6 py-3 sm:py-4 outline-none resize-none"
            />
            {errors.message && (
              <p className="text-yellow-300 text-sm mt-2">{errors.message}</p>
            )}
          </div>

          {/* Submit */}
          <div className="md:col-span-2 flex justify-center mt-6">
            <button
              type="submit"
              disabled={!isValid}
              className={`px-6 sm:px-12 py-3 sm:py-4 rounded-full font-medium transition
                ${
                  isValid
                    ? "bg-yellow-400 text-black hover:scale-105"
                    : "bg-yellow-400/50 text-black cursor-not-allowed"
                }`}
            >
              Send
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
