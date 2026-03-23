export default function CTASection() {
  return (
    <section className="relative w-full py-20 md:py-28 overflow-hidden bg-white">

      {/* GRID BACKGROUND */}
      <div
        className="absolute inset-0 opacity-40
        bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),
             linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)]
        bg-[size:60px_60px] md:bg-[size:80px_80px]"
      />

      {/* CORNER BORDERS */}
      <span className="absolute top-4 left-4 sm:top-6 sm:left-6 w-6 h-6 sm:w-8 sm:h-8 border-t-2 border-l-2 border-black"></span>
      <span className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 w-6 h-6 sm:w-8 sm:h-8 border-b-2 border-r-2 border-black"></span>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">

        {/* Heading */}
        <h2 className="text-2xl sm:text-3xl md:text-6xl font-semibold leading-tight mb-6">
          Be discovered everywhere that matters
        </h2>

        {/* Subtext */}
        <p className="text-gray-600 text-sm sm:text-base md:text-lg mb-8 max-w-2xl mx-auto">
          Your brand should show up across AI assistants, search engines, and every surface where your buyers make decisions.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-6">

          <button className="w-full sm:w-auto bg-black text-white px-6 py-3 rounded-lg font-medium hover:opacity-90 transition">
            Get Started Free
          </button>

          <button className="w-full sm:w-auto border px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition">
            Book a Demo
          </button>

        </div>

        {/* Footer text */}
        <p className="text-xs sm:text-sm text-gray-500">
          Trusted by teams at YC-backed companies and beyond
        </p>

      </div>
    </section>
  );
}