export default function HeroVisualExact() {
  return (
    <section className="relative w-full bg-[#f8fafc] py-20 md:py-24 overflow-hidden">

      {/* GRID BACKGROUND */}
      <div className="absolute inset-0 opacity-40
        bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),
             linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)]
        bg-[size:50px_50px] md:bg-[size:60px_60px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">

        {/* Notification */}
        <div className="absolute -top-12 md:-top-16 left-1/2 -translate-x-1/2 w-[95%] sm:w-full max-w-3xl bg-white border shadow-lg rounded-xl p-4 flex flex-col sm:flex-row gap-2 sm:gap-0 justify-between items-start sm:items-center z-20">
          <div>
            <p className="font-semibold text-xs sm:text-sm">
              New Page Drafted: Why Enterprise Teams Are Switching to Usage-Based Pricing
            </p>
            <p className="text-xs text-gray-500">
              Based on your latest research, I drafted...
            </p>
          </div>
          <button className="text-sm text-orange-500 font-medium">
            View Draft →
          </button>
        </div>

        {/* MAIN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">

          {/* LEFT SIDE */}
          <div className="hidden lg:flex lg:col-span-3 flex-col gap-6 relative">

            {/* vertical line */}
            <div className="absolute right-4 top-4 bottom-4 w-px bg-gray-200"></div>

            {[
              "Github Codebase",
              "Knowledge Base",
              "Sales Calls",
              "Slack Huddles",
              "Web Research",
            ].map((item, i) => (
              <div key={i} className="relative flex items-center justify-between bg-white border shadow-sm rounded-xl px-4 py-3">

                <div>
                  <p className="font-medium text-sm">{item}</p>
                  <p className="text-xs text-gray-400">LIVE SYNC</p>
                </div>

                {/* dot */}
                <div className="w-3 h-3 bg-blue-500 rounded-full absolute right-[-6px]"></div>
              </div>
            ))}
          </div>

          {/* CENTER EDITOR */}
          <div className="col-span-1 lg:col-span-6">
            <div className="bg-white border rounded-2xl shadow-xl p-5 sm:p-6 md:p-8 relative">

              {/* Header */}
              <div className="flex justify-between items-center mb-4">
                <p className="text-sm font-medium">Post Editor</p>
                <span className="text-xs bg-green-100 text-green-600 px-2 py-1 rounded">
                  AUTO-SAVING
                </span>
              </div>

              {/* Toolbar */}
              <div className="flex gap-4 text-gray-500 text-sm mb-4">
                <span>B</span>
                <span>I</span>
                <span>U</span>
                <span>🔗</span>
                <span>🖼</span>
              </div>

              {/* Title */}
              <h2 className="text-lg sm:text-xl md:text-2xl font-semibold mb-4">
                Why Enterprises Are Switching to Usage-Based Pricing
              </h2>

              {/* Content */}
              <p className="text-gray-600 text-sm leading-relaxed">
                Flat-rate pricing made sense when software was simple. As products grow more modular,
                the misalignment between what customers use and what they pay for becomes a retention risk.
              </p>

              <p className="text-gray-600 text-sm leading-relaxed mt-3">
                Usage-based models reduce friction at the point of adoption and expand revenue as customers grow.
              </p>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="hidden lg:block lg:col-span-3 relative">

            <div className="relative lg:absolute lg:top-16 w-full bg-white border shadow-xl rounded-2xl p-5">

              <div className="flex justify-between items-center mb-3">
                <p className="font-semibold text-sm">Brand Visibility</p>
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                  ↗
                </div>
              </div>

              {/* Graph */}
              <div className="h-20 bg-gradient-to-r from-green-100 to-green-300 rounded mb-4"></div>

              <p className="text-xs text-gray-400 mb-1">VISIBILITY SCORE</p>

              <div className="flex justify-between items-center">
                <p className="text-2xl font-bold">87.6%</p>
                <span className="text-xs bg-green-100 text-green-600 px-2 py-1 rounded">
                  ↑ 1.27%
                </span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}