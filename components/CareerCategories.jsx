export default function CareerCategories() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-24">
      {/* Section Heading */}
      <h2 className="text-center text-2xl sm:text-3xl md:text-4xl font-serif mb-12 sm:mb-16">
        Shape The Future Of Healthcare Education
      </h2>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Teaching Card */}
        <div className="bg-gray-100 rounded-3xl p-6 sm:p-10">
          <h3 className="text-2xl font-serif mb-4">Teaching</h3>

          <p className="text-gray-600 mb-8 leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut laboreLorem
          </p>

          <button className="inline-flex items-center gap-4 bg-yellow-400 px-6 py-3 rounded-full font-medium hover:scale-105 transition">
            Apply Now
            <span className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
              ↗
            </span>
          </button>
        </div>

        {/* Non-Teaching Card */}
        <div className="bg-gray-100 rounded-3xl p-10">
          <h3 className="text-2xl font-serif mb-4">Non-Teaching</h3>

          <p className="text-gray-600 mb-8 leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut laboreLorem
          </p>

          <button className="inline-flex items-center gap-4 bg-yellow-400 px-6 py-3 rounded-full font-medium hover:scale-105 transition">
            Apply Now
            <span className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
              ↗
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
