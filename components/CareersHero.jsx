import Image from "next/image";

export default function CareersHero() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-4">
      <div className="relative h-[300px] sm:h-[420px] rounded-3xl overflow-hidden">
        {/* Background Image */}
        <Image
          src="/careers-bg.jpg" // place image in /public
          alt="Careers"
          fill
          priority
          className="object-cover"
        />

        {/* Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

        {/* Content */}
        <div className="absolute bottom-6 left-4 sm:bottom-12 sm:left-12 text-white">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif mb-4 sm:mb-6">
            Careers
          </h1>

          {/* Breadcrumb */}
          <div className="inline-flex items-center gap-3 bg-white text-black px-4 sm:px-6 py-2 sm:py-3 rounded-full text-sm font-medium">
            <span>HOME</span>
            <span className="w-2 h-2 bg-yellow-400 rounded-full" />
            <span>CAREERS</span>
          </div>
        </div>
      </div>
    </section>
  );
}
