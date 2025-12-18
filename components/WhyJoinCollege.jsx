import Image from "next/image";

export default function WhyJoinCollege() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Image Section */}
        <div className="relative">
          {/* Blue offset background */}
          <div className="absolute -right-4 -bottom-4 md:-right-6 md:-bottom-6 w-full h-full bg-blue-500 rounded-3xl" />

          {/* Main Image */}
          <div className="relative rounded-3xl overflow-hidden">
            <Image
              src="/images/why-join-college.jpg"
              alt="Students on campus"
              width={520}
              height={420}
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* Content Section */}
        <div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif mb-4 sm:mb-6">
            Why Join Our College
          </h2>

          <p className="text-gray-600 leading-relaxed mb-6">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut laboreLorem ipsum dolor sit amet,
            consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
            labore Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
            do eiusmod tempor incididunt.
          </p>

          <p className="text-gray-600 leading-relaxed mb-10">
            ut laboreLorem ipsum dolor sit amet, consectetur adipiscing elit,
            sed do eiusmod tempor incididunt ut laboreLorem ipsum dolor sit
            amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt
            ut labore
          </p>

          {/* CTA Button */}
          <button className="inline-flex items-center gap-4 bg-yellow-400 px-4 sm:px-6 py-2 sm:py-3 rounded-full font-medium hover:scale-105 transition">
            Start Your Career
            <span className="w-7 h-7 sm:w-8 sm:h-8 bg-white rounded-full flex items-center justify-center text-black">
              ↗
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
