const users = [
  {
    title: "B2B Companies Investing in Growth",
    desc: "You have a brand people recognize and want to grow across AI-native channels.",
  },
  {
    title: "Marketing & Content Teams",
    desc: "Move beyond generic AI output with content grounded in your company’s knowledge.",
  },
  {
    title: "Founders & Growth Leaders",
    desc: "Turn your company’s expertise into content that reaches the right audience.",
  },
];

export default function WhoUsesWaldium() {
  return (
    <section className="relative w-full py-20 md:py-24 overflow-hidden bg-white">

      {/* Background */}
      <div className="absolute inset-0 opacity-30
        bg-[radial-gradient(circle_at_50%_50%,#e5e7eb,transparent_70%)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 md:gap-10 items-start">

          {/* LEFT HEADING */}
          <div className="lg:col-span-1">
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-semibold leading-tight">
              Who uses <br className="hidden sm:block" /> Waldium
            </h2>
          </div>

          {/* RIGHT CARDS */}
          <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

            {users.map((item, i) => (
              <div
                key={i}
                className="relative border border-gray-200 rounded-xl p-5 sm:p-6 bg-white shadow-sm"
              >

                {/* Corner Borders */}
                <span className="absolute top-0 left-0 w-5 h-5 sm:w-6 sm:h-6 border-t-2 border-l-2 border-black"></span>
                <span className="absolute top-0 right-0 w-5 h-5 sm:w-6 sm:h-6 border-t-2 border-r-2 border-black"></span>
                <span className="absolute bottom-0 left-0 w-5 h-5 sm:w-6 sm:h-6 border-b-2 border-l-2 border-black"></span>
                <span className="absolute bottom-0 right-0 w-5 h-5 sm:w-6 sm:h-6 border-b-2 border-r-2 border-black"></span>

                <h3 className="text-base sm:text-lg font-semibold mb-3">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {item.desc}
                </p>

              </div>
            ))}

          </div>
        </div>
      </div>
    </section>
  );
}