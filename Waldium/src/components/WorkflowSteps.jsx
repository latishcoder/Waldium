const steps = [
  {
    title: "Curate Your Knowledge",
    desc: "Upload docs, connect sources, and build a living knowledge base grounded in your company’s expertise.",
  },
  {
    title: "Research & Ideate",
    desc: "Continuously discover relevant topics based on your industry and internal knowledge.",
  },
  {
    title: "Publish & Schedule",
    desc: "Review, edit, and publish content across your calendar with ease.",
  },
  {
    title: "Get Discovered",
    desc: "Track performance across AI, search, and recommendation systems.",
  },
];

export default function WorkflowSteps() {
  return (
    <section className="relative w-full py-20 md:py-24 overflow-hidden bg-white">

      {/* Background */}
      <div className="absolute inset-0 opacity-30
        bg-[radial-gradient(circle_at_50%_50%,#e5e7eb,transparent_70%)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">

          {steps.map((step, i) => (
            <div
              key={i}
              className="relative border border-gray-200 rounded-xl p-5 sm:p-6 bg-white shadow-sm"
            >

              {/* Corner Borders */}
              <span className="absolute top-0 left-0 w-5 h-5 sm:w-6 sm:h-6 border-t-2 border-l-2 border-black"></span>
              <span className="absolute top-0 right-0 w-5 h-5 sm:w-6 sm:h-6 border-t-2 border-r-2 border-black"></span>
              <span className="absolute bottom-0 left-0 w-5 h-5 sm:w-6 sm:h-6 border-b-2 border-l-2 border-black"></span>
              <span className="absolute bottom-0 right-0 w-5 h-5 sm:w-6 sm:h-6 border-b-2 border-r-2 border-black"></span>

              {/* Step Number */}
              <div className="absolute -top-2 left-4 bg-black text-white text-[10px] sm:text-xs px-2 py-1 rounded">
                {i + 1}
              </div>

              {/* Content */}
              <h3 className="text-base sm:text-lg font-semibold mb-3 mt-4">
                {step.title}
              </h3>

              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                {step.desc}
              </p>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}