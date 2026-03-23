const data = [
  {
    title: "Comparison Guides",
    desc: "Honest comparisons that help buyers evaluate your product against alternatives.",
    color: "text-green-500",
    box: 'Prospect searches "[Your product] vs [competitor]" → Your comparison surfaces first',
  },
  {
    title: "Knowledge Base Articles",
    desc: "Continuously updated reference material for customers and AI systems.",
    color: "text-red-500",
    box: "AI agent pulls your article to answer real questions",
  },
  {
    title: "Industry Insights",
    desc: "Research-backed perspectives that position your company as a leader.",
    color: "text-yellow-500",
    box: "Your insight becomes the go-to reference for trends",
  },
];

export default function DiscoveryCards() {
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

        {/* GRID */}
        <div className="relative grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-10">

          {/* Vertical Lines */}
          <div className="hidden lg:block absolute left-1/3 top-0 bottom-0 w-px bg-gray-200"></div>
          <div className="hidden lg:block absolute left-2/3 top-0 bottom-0 w-px bg-gray-200"></div>

          {data.map((item, i) => (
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
              <div className={`flex items-center gap-2 text-[10px] sm:text-xs font-medium mb-4 ${item.color}`}>
                <span>✦</span>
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