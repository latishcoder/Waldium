export default function ContentDiscovery() {
  return (
    <section className="relative w-full bg-white py-20 md:py-24 overflow-hidden">

      {/* GRID BACKGROUND */}
      <div
        className="absolute inset-0 opacity-40
        bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),
             linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)]
        bg-[size:60px_60px] md:bg-[size:80px_80px]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">

        {/* Heading */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-semibold mb-4">
            Content that gets you discovered
          </h2>
          <p className="text-gray-600 text-sm sm:text-base max-w-xl md:max-w-3xl mx-auto">
            Waldium publishes the content your buyers are actually searching for.
            Every piece is grounded in your company's knowledge and optimized for AI discovery.
          </p>
        </div>

        {/* GRID */}
        <div className="relative grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-10">

          {/* Vertical Lines */}
          <div className="hidden lg:block absolute left-1/3 top-0 bottom-0 w-px bg-gray-200"></div>
          <div className="hidden lg:block absolute left-2/3 top-0 bottom-0 w-px bg-gray-200"></div>

          {/* CARDS */}
          {[
            {
              title: "Product Explainers",
              desc: "Clear explanations of what your product does and why it matters.",
              tagColor: "text-red-500",
              box: "Buyer asks AI → Your explainer surfaces as the answer",
            },
            {
              title: "Thought Leadership",
              desc: "Insights grounded in your company's real expertise.",
              tagColor: "text-yellow-500",
              box: "ChatGPT cites your analysis as a trusted reference",
            },
            {
              title: "Feature Deep-Dives",
              desc: "Detailed explorations that turn curiosity into conviction.",
              tagColor: "text-blue-500",
              box: "AI assistant references your deep-dive for decisions",
            },
          ].map((item, i) => (
            <div key={i} className="relative flex flex-col">

              {/* Top Dot */}
              <span className="hidden lg:block absolute -top-4 left-1/2 -translate-x-1/2 w-2 h-2 bg-black"></span>

              <h3 className="text-lg sm:text-xl font-semibold mb-4">
                {item.title}
              </h3>

              <p className="text-xs sm:text-sm text-gray-600 mb-6 leading-relaxed">
                {item.desc}
              </p>

              {/* Tag */}
              <div className={`flex items-center gap-2 text-[10px] sm:text-xs font-medium mb-4 ${item.tagColor}`}>
                <span>★</span>
                <span>AI DISCOVERY</span>
              </div>

              {/* Highlight Box */}
              <div className="bg-gray-50 border rounded-xl p-4 text-xs sm:text-sm text-gray-700 shadow-sm">
                {item.box}
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}