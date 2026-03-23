import { useState } from "react";

const tabs = [
  {
    title: "Continuous Research",
    content:
      "Waldium monitors your industry and identifies topics worth writing about continuously.",
  },
  {
    title: "Knowledge Curation",
    content: "Capture and organize your company’s internal knowledge into a structured system.",
  },
  {
    title: "Expert Interviews (Riffs)",
    content: "Run structured interviews to extract deep insights from your experts.",
  },
  {
    title: "Discovery Analytics",
    content: "Track where your brand shows up across AI and search ecosystems.",
  },
  {
    title: "Schedules & Publishing",
    content: "Plan, review, and publish content across your calendar.",
  },
  {
    title: "Professional Editor",
    content: "Edit drafts that sound like your brand, not generic AI.",
  },
  {
    title: "Hosted Site",
    content: "Your content lives on a fast, secure hosted site.",
  },
  {
    title: "Ideas & Topic Pipeline",
    content: "Maintain a continuous pipeline of high-quality ideas.",
  },
];

export default function LifecycleTabs() {
  const [active, setActive] = useState(0);

  return (
    <section className="w-full py-20 md:py-24 bg-white">

      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* Heading */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-semibold mb-4">
            The full publishing lifecycle, not just writing
          </h2>
          <p className="text-gray-600 text-sm sm:text-base max-w-xl md:max-w-3xl mx-auto">
            Waldium handles research, drafting, publishing, and discovery in one system.
          </p>
        </div>

        {/* Container */}
        <div className="relative border border-gray-200 rounded-xl overflow-hidden">

          <div className="grid grid-cols-1 lg:grid-cols-3">

            {/* MOBILE TABS (SCROLLABLE) */}
            <div className="lg:hidden overflow-x-auto border-b bg-gray-50">
              <div className="flex w-max">
                {tabs.map((tab, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    className={`px-4 py-3 text-xs whitespace-nowrap border-r transition
                      ${active === i
                        ? "bg-black text-white"
                        : "text-gray-600"
                      }`}
                  >
                    {tab.title}
                  </button>
                ))}
              </div>
            </div>

            {/* DESKTOP LEFT TABS */}
            <div className="hidden lg:block border-r bg-gray-50">
              {tabs.map((tab, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`w-full text-left px-6 py-4 text-sm border-b transition
                    ${active === i
                      ? "bg-black text-white font-medium"
                      : "text-gray-600 hover:bg-gray-100"
                    }`}
                >
                  {tab.title}
                </button>
              ))}
            </div>

            {/* RIGHT CONTENT */}
            <div className="lg:col-span-2 p-6 sm:p-8 md:p-10 flex items-center min-h-[200px]">
              <h3 className="text-lg sm:text-2xl md:text-4xl font-semibold leading-snug">
                {tabs[active].content}
              </h3>
            </div>

          </div>

          {/* Corner Dots */}
          <span className="absolute w-2 h-2 bg-black top-0 left-0"></span>
          <span className="absolute w-2 h-2 bg-black top-0 right-0"></span>
          <span className="absolute w-2 h-2 bg-black bottom-0 left-0"></span>
          <span className="absolute w-2 h-2 bg-black bottom-0 right-0"></span>

        </div>
      </div>
    </section>
  );
}