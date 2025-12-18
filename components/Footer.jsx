export default function Footer() {
  return (
    <footer className="bg-[#1f5b8f] text-white pt-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Logo & About */}
        <div>
          <div className="bg-white text-black w-32 h-32 flex items-center justify-center rounded-b-2xl mb-6">
            <span className="text-xl font-semibold">Logo</span>
          </div>

          <p className="text-sm text-gray-200 leading-relaxed mb-6">
            Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit, Sed Do
            Eiusmod Tempor Incididunt Ut
          </p>

          <h4 className="mb-3 font-medium">Follow Us</h4>
          <div className="flex gap-4 text-lg">
            <span>🌐</span>
            <span>🐦</span>
            <span>▶️</span>
            <span>💼</span>
            <span>📸</span>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-xl font-serif mb-6">Quick Link</h4>
          <ul className="space-y-3 text-sm">
            <li>Admissions</li>
            <li>Campus Life</li>
            <li>Placements</li>
            <li>Academics</li>
            <li>Careers</li>
          </ul>
        </div>

        {/* Academics */}
        <div>
          <h4 className="text-xl font-serif mb-6">Academics</h4>
          <ul className="space-y-3 text-sm">
            <li>Bachelor of Physiotherapy</li>
            <li>Master of Physiotherapy</li>
            <li>Bachelor of Occupational Therapy</li>
            <li>Master of Occupational Therapy</li>
            <li>Master of Science</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-xl font-serif mb-6">Contact Us</h4>

          <p className="text-sm leading-relaxed mb-4">
            📍 Lorem ipsum odor amet, consectetuer adipiscing elit. Hac arcu
            primis hac in senectus sit penatibus.
          </p>

          <p className="text-sm mb-2">✉️ college@gmail.com</p>
          <p className="text-sm">📞 000-000-000</p>
        </div>
      </div>

      {/* Bottom */}
      <div className="mt-16 bg-[#2f72b3] text-center py-4 text-sm">
        © College 2025 – All Rights Reserved | Designed & Developed by Xtract
      </div>
    </footer>
  );
}
