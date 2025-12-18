"use client";

export default function Navbar() {
  return (
    <header className="w-full bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between">
        {/* Logo */}
        <div className="text-2xl font-semibold">Logo</div>

        {/* Navigation */}
        <nav className="hidden md:flex gap-8 text-sm font-medium">
          <a href="#">Home</a>
          <a href="#">About Us</a>
          <a href="#">Academics</a>
          <a href="#">Campus Life</a>
          <a href="#">Professional Activities</a>
          <a href="#">Careers</a>
        </nav>

        {/* CTA Buttons */}
        <div className="flex items-center gap-2">
          <button className="border border-yellow-400 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-sm">
            Admission
          </button>
          <button className="bg-yellow-400 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-sm">
            Contact
          </button>
        </div>
      </div>
    </header>
  );
}
