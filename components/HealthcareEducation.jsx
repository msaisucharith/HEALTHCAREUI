import Image from "next/image";

const featuresLeft = [
  {
    title: "Advanced Laboratories & Facilities",
    desc: "Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit, Sed Do Eiusmod Tempor Incididunt Ut Labore Et Dolore",
  },
  {
    title: "Hands-On Clinical Training",
    desc: "Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit, Sed Do Eiusmod Tempor Incididunt Ut Labore Et Dolore",
  },
];

const featuresRight = [
  {
    title: "Personalized Academic Mentorship",
    desc: "Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit, Sed Do Eiusmod Tempor Incididunt Ut Labore Et Dolore",
  },
  {
    title: "Industry Internships",
    desc: "Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit, Sed Do Eiusmod Tempor Incididunt Ut Labore Et Dolore",
  },
];

export default function HealthcareEducation() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-24">
      {/* Section Title */}
      <h2 className="text-center text-2xl sm:text-3xl md:text-4xl font-serif mb-12 sm:mb-20">
        Shape The Future Of Healthcare Education
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16 items-center">
        {/* Left Features */}
        <div className="space-y-8">
          {featuresLeft.map((item, index) => (
            <div key={index} className="bg-gray-100 rounded-2xl p-6 border">
              <h3 className="text-lg font-medium mb-3">{item.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Center Image */}
        <div className="flex justify-center">
          <div className="bg-yellow-200 rounded-3xl p-4 sm:p-6 max-w-[260px] sm:max-w-[300px] mx-auto">
            <Image
              src="/images/healthcare-doctor.png"
              alt="Healthcare professional"
              width={300}
              height={420}
              className="rounded-2xl object-cover"
              priority
            />
          </div>
        </div>

        {/* Right Features */}
        <div className="space-y-8">
          {featuresRight.map((item, index) => (
            <div key={index} className="bg-gray-100 rounded-2xl p-6 border">
              <h3 className="text-lg font-medium mb-3">{item.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
