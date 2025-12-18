export default function CTABanner() {
  return (
    <section className="py-12 sm:py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto bg-yellow-400 rounded-3xl px-6 sm:px-10 py-10 sm:py-14 flex flex-col md:flex-row items-center justify-between gap-8 sm:gap-10">
        {/* Text */}
        <div className="max-w-3xl">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif mb-4">
            Shape The Future Of Healthcare <br />
            Start Your Journey Today!
          </h2>

          <p className="text-sm text-gray-800 leading-relaxed">
            Lorem Ipsum Odor Amet, Consectetuer Adipiscing Elit. Hac Arcu Primis
            Hac In Senectus Sit Penatibus. Efficitur Rutrum Pellentesque
          </p>
        </div>

        {/* Button */}
        <button className="bg-white text-black px-6 sm:px-10 py-3 sm:py-4 rounded-full font-medium hover:bg-gray-100 transition">
          Apply Now
        </button>
      </div>
    </section>
  );
}
