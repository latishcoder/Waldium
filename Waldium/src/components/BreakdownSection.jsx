export default function BreakdownSection() {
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
            The old playbook is breaking down.
          </h2>
          <p className="text-gray-600 text-sm sm:text-base max-w-xl md:max-w-2xl mx-auto">
            You're paying more for ads and getting less. Your content isn't showing up
            where decisions are being made. The companies that figure out AI-native
            discovery first will win.
          </p>
        </div>

        {/* MAIN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

          {/* LEFT SIDE */}
          <div className="flex flex-col gap-6 md:gap-8">

            {[
              {
                title: "People discover products through AI now",
                desc: "ChatGPT, Claude, Perplexity, and AI agents embedded inside enterprise tools are where your buyers evaluate and choose products.",
              },
              {
                title: "AI recommends your competitors, not you",
                desc: "When someone asks an AI assistant, your competitors show up because they have more structured content.",
              },
              {
                title: "The gap isn't tools. It's knowledge.",
                desc: "AI tools produce generic content. Without your company’s knowledge, it's just noise.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="relative border border-gray-200 rounded-xl p-5 sm:p-6 bg-white shadow-sm"
              >
                <h3 className="font-semibold text-base sm:text-lg mb-2">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {item.desc}
                </p>

                {/* Corner Dots */}
                <span className="absolute w-2 h-2 bg-black -top-1 -left-1"></span>
                <span className="absolute w-2 h-2 bg-black -bottom-1 -right-1"></span>
              </div>
            ))}
          </div>

          {/* RIGHT SIDE */}
          <div className="relative flex flex-col items-start justify-center">

            {/* AI Label */}
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 sm:w-8 sm:h-8 bg-gray-200 rounded-full flex items-center justify-center text-xs sm:text-sm">
                AI
              </div>
              <p className="text-sm font-medium">AI Assistant</p>
            </div>

            {/* Card */}
            <div className="bg-white border rounded-xl shadow-md p-5 sm:p-6 max-w-sm sm:max-w-md">
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                "For project management, I'd recommend Linear for engineering teams,
                Asana for cross-functional work, and Monday.com for non-technical teams."
              </p>
            </div>

            {/* Caption */}
            <p className="text-xs text-gray-500 mt-4">
              - Your competitors getting recommended while your brand is invisible
            </p>

            {/* Decorative Blur */}
            <div className="absolute inset-0 pointer-events-none opacity-30
              bg-[radial-gradient(circle_at_50%_50%,#e5e7eb,transparent_70%)]">
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}