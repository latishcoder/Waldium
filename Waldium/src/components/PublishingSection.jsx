export default function PublishingSection() {
  return (
    <section className="relative w-full bg-white py-20 md:py-24">

      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* Heading */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-semibold mb-4">
            Your publishing wing, powered by AI
          </h2>
          <p className="text-gray-600 text-sm sm:text-base max-w-xl md:max-w-3xl mx-auto">
            Waldium turns your company's internal knowledge, research, and expert interviews
            into a continuous stream of published, discoverable, on-brand content.
            Like having a newsroom without hiring a newsroom.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10">

          {/* LEFT CARD */}
          <div className="relative border border-gray-200 rounded-xl p-5 sm:p-6 md:p-8 bg-white shadow-sm">

            {/* Corner Borders */}
            <span className="absolute top-0 left-0 w-5 h-5 sm:w-6 sm:h-6 border-t-2 border-l-2 border-black"></span>
            <span className="absolute top-0 right-0 w-5 h-5 sm:w-6 sm:h-6 border-t-2 border-r-2 border-black"></span>
            <span className="absolute bottom-0 left-0 w-5 h-5 sm:w-6 sm:h-6 border-b-2 border-l-2 border-black"></span>
            <span className="absolute bottom-0 right-0 w-5 h-5 sm:w-6 sm:h-6 border-b-2 border-r-2 border-black"></span>

            <h3 className="text-lg sm:text-xl font-semibold mb-2">
              Continuous Research & Drafting
            </h3>

            <p className="text-xs sm:text-sm text-gray-600 mb-6 leading-relaxed">
              Waldium continuously monitors your industry, pulls from your internal knowledge,
              identifies topics worth writing about, and produces drafts grounded in real context.
            </p>

            {/* Inner UI */}
            <div className="border rounded-lg p-4 bg-gray-50 space-y-3">

              <div className="flex justify-between items-center text-xs sm:text-sm">
                <span className="font-medium">⚡ Generating Article</span>
                <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">
                  GPT-5
                </span>
              </div>

              {/* Fake content lines */}
              <div className="space-y-2">
                <div className="h-2.5 sm:h-3 bg-gray-300 rounded w-3/4"></div>
                <div className="h-2.5 sm:h-3 bg-gray-300 rounded w-full"></div>
                <div className="h-2.5 sm:h-3 bg-gray-300 rounded w-2/3"></div>
                <div className="h-2.5 sm:h-3 bg-gray-200 rounded w-1/2"></div>
              </div>

              {/* Tags */}
              <div className="flex gap-2 flex-wrap text-[10px] sm:text-xs">
                <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded">
                  Knowledge Base
                </span>
                <span className="bg-purple-100 text-purple-600 px-2 py-1 rounded">
                  Expert Interviews
                </span>
              </div>

              {/* Bottom Stats */}
              <div className="grid grid-cols-2 gap-3 sm:gap-4 pt-2">
                <div className="border rounded p-2 text-center">
                  <p className="text-[10px] sm:text-xs text-gray-400">Progress</p>
                  <p className="font-semibold text-sm sm:text-base">8/12</p>
                </div>
                <div className="border rounded p-2 text-center">
                  <p className="text-[10px] sm:text-xs text-gray-400">Word Count</p>
                  <p className="font-semibold text-sm sm:text-base">1,847</p>
                </div>
              </div>

            </div>
          </div>

          {/* RIGHT CARD */}
          <div className="relative border border-gray-200 rounded-xl p-5 sm:p-6 md:p-8 bg-white shadow-sm">

            {/* Corner Borders */}
            <span className="absolute top-0 left-0 w-5 h-5 sm:w-6 sm:h-6 border-t-2 border-l-2 border-black"></span>
            <span className="absolute top-0 right-0 w-5 h-5 sm:w-6 sm:h-6 border-t-2 border-r-2 border-black"></span>
            <span className="absolute bottom-0 left-0 w-5 h-5 sm:w-6 sm:h-6 border-b-2 border-l-2 border-black"></span>
            <span className="absolute bottom-0 right-0 w-5 h-5 sm:w-6 sm:h-6 border-b-2 border-r-2 border-black"></span>

            <h3 className="text-lg sm:text-xl font-semibold mb-2">
              Expert Interviews & Knowledge Curation
            </h3>

            <p className="text-xs sm:text-sm text-gray-600 mb-6 leading-relaxed">
              Capture your company’s real knowledge through interviews and build a living,
              continuously updated knowledge base.
            </p>

            {/* Inner UI */}
            <div className="border rounded-lg p-4 bg-gray-50 space-y-3">

              <div className="flex justify-between items-center text-xs sm:text-sm">
                <span className="font-medium">Knowledge Sources</span>
                <span className="text-xs text-gray-500">3 Connected</span>
              </div>

              {/* List Items */}
              {[
                { title: "Product Documentation", status: "Synced" },
                { title: "yourcompany.com", status: "Live" },
                { title: "Expert Interviews", status: "Active" },
              ].map((item, i) => (
                <div key={i} className="flex justify-between items-center border rounded p-3 bg-white">
                  <div>
                    <p className="text-xs sm:text-sm font-medium">{item.title}</p>
                    <p className="text-[10px] sm:text-xs text-gray-400">Details</p>
                  </div>
                  <span className="text-[10px] sm:text-xs bg-green-100 text-green-600 px-2 py-1 rounded">
                    {item.status}
                  </span>
                </div>
              ))}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}