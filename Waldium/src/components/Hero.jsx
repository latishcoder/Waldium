export default function Hero() {
  return (
    <section className="relative w-full bg-white overflow-hidden">

      {/* Grid Background */}
      <div
        className="absolute inset-0 opacity-50
        bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),
             linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)]
        bg-[size:50px_50px] md:bg-[size:60px_60px]"
      />

      {/* Content */}
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 py-20 sm:py-24 text-center">

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1 border rounded-full text-xs sm:text-sm bg-white shadow-sm mb-6">
          <span className="bg-orange-500 text-white text-xs px-2 py-0.5 rounded">
            Y
          </span>
          Backed by Y Combinator
        </div>

        {/* Heading */}
        <h1 className="text-3xl sm:text-4xl md:text-6xl font-semibold tracking-tight leading-tight mb-6">
          AI-native CMS. <br className="hidden sm:block" />
          Built for reach.
        </h1>

        {/* Description */}
        <p className="text-gray-600 text-sm sm:text-base md:text-lg max-w-2xl md:max-w-3xl mx-auto mb-8 leading-relaxed">
          Waldium works like a newsroom for your brand: researching,
          interviewing experts, curating knowledge, and publishing content
          that drives AI-native discovery.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">

          <button className="w-full sm:w-auto bg-black text-white px-6 py-3 rounded-lg flex items-center justify-center gap-2 hover:opacity-90 transition">
            Get Started →
          </button>

          <button className="w-full sm:w-auto border px-6 py-3 rounded-lg hover:bg-gray-100 transition">
            Book a Demo
          </button>

        </div>

      </div>
    </section>
  );
}