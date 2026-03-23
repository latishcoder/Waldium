export default function PublishingAnalytics() {
  return (
    <section className="relative w-full bg-white py-16 md:py-24">

      <div className="max-w-7xl mx-auto px-4 sm:px-6">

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
              Publishing on Your Domain
            </h3>

            <p className="text-xs sm:text-sm text-gray-600 mb-6 leading-relaxed">
              Publish to a professionally designed site on your custom domain.
              Waldium handles hosting, SSL, and infrastructure so the gap between
              content creation and publishing disappears.
            </p>

            {/* Inner UI */}
            <div className="border rounded-lg bg-gray-50">

              {/* Header */}
              <div className="flex justify-between items-center px-4 py-3 border-b text-xs sm:text-sm">
                <span className="font-medium">blog.yourcompany.com</span>
                <span className="text-gray-500">Blog • Resources</span>
              </div>

              {/* Articles */}
              <div className="p-4 space-y-3">

                {[
                  {
                    title: "Why Usage-Based Pricing Is Winning",
                    desc: "How consumption models are changing B2B buying decisions.",
                    time: "8 min read",
                  },
                  {
                    title: "How to Evaluate Vendors",
                    desc: "A framework for shortlisting and choosing the right partner.",
                    time: "5 min read",
                  },
                ].map((item, i) => (
                  <div key={i} className="border rounded-lg p-3 bg-white">
                    <div className="flex gap-2 text-[10px] sm:text-xs mb-1">
                      <span className="bg-blue-100 text-blue-600 px-2 py-0.5 rounded">
                        Guide
                      </span>
                      <span className="text-gray-400">{item.time}</span>
                    </div>
                    <p className="text-xs sm:text-sm font-medium">{item.title}</p>
                    <p className="text-[10px] sm:text-xs text-gray-500">
                      {item.desc}
                    </p>
                  </div>
                ))}

              </div>

              {/* Bottom Stats */}
              <div className="grid grid-cols-2 gap-3 sm:gap-4 p-4">
                <div className="border rounded p-2 sm:p-3">
                  <p className="text-[10px] sm:text-xs text-gray-400">Published</p>
                  <p className="font-semibold text-sm sm:text-base">47</p>
                </div>
                <div className="border rounded p-2 sm:p-3">
                  <p className="text-[10px] sm:text-xs text-gray-400">SSL Status</p>
                  <p className="font-semibold text-green-600 text-sm sm:text-base">
                    Active
                  </p>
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
              Discovery & Reach Analytics
            </h3>

            <p className="text-xs sm:text-sm text-gray-600 mb-6 leading-relaxed">
              Track how your content performs across AI assistants, search engines,
              and recommendation systems.
            </p>

            {/* Inner UI */}
            <div className="border rounded-lg bg-gray-50 p-4 space-y-4">

              {/* Header */}
              <div className="flex justify-between text-xs sm:text-sm">
                <span className="font-medium">Content Analytics</span>
                <span className="text-gray-400 text-xs">Last 30 days</span>
              </div>

              {/* Chart */}
              <div className="h-32 sm:h-40 bg-gradient-to-r from-orange-100 to-orange-300 rounded-lg flex items-end p-3">
                <div className="w-full h-full bg-gradient-to-t from-orange-400/70 to-transparent rounded-lg"></div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <div className="border rounded p-2 sm:p-3">
                  <p className="text-[10px] sm:text-xs text-gray-400">Total Views</p>
                  <p className="font-semibold text-sm sm:text-base">12.4K</p>
                </div>
                <div className="border rounded p-2 sm:p-3">
                  <p className="text-[10px] sm:text-xs text-gray-400">Growth</p>
                  <p className="font-semibold text-green-600 text-sm sm:text-base">
                    +23%
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}