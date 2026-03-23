import { Linkedin, Twitter, MessageCircle, Github } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-white pt-16 md:pt-20 pb-10 border-t">

      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* TOP */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 md:gap-12 mb-12">

          {/* LEFT SECTION */}
          <div className="lg:col-span-2">

            {/* Logo */}
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-black rounded flex items-center justify-center text-white font-bold">
                W
              </div>
              <span className="font-semibold text-base sm:text-lg">waldium</span>
            </div>

            {/* Description */}
            <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-6 max-w-sm">
              Waldium continuously researches your space, interviews your experts,
              and curates your company's knowledge to publish content that expands your reach.
            </p>

            {/* Social Icons */}
            <div className="flex gap-4 text-gray-500">
              {[Linkedin, Twitter, MessageCircle, Github].map((Icon, i) => (
                <div
                  key={i}
                  className="p-2 rounded-md hover:bg-gray-100 cursor-pointer transition"
                >
                  <Icon size={18} className="hover:text-black" />
                </div>
              ))}
            </div>

          </div>

          {/* LINKS */}
          {[
            {
              title: "Resources",
              links: ["Pricing", "Blog", "Newsletter", "Affiliates", "GEO Report", "Brand Kit"],
            },
            {
              title: "Docs",
              links: ["Quickstart", "API reference", "Themes"],
            },
            {
              title: "Company",
              links: ["About", "Careers", "Contact Us", "Status", "Book a Demo"],
            },
            {
              title: "Legal",
              links: ["Terms and Conditions", "Privacy Policy"],
            },
          ].map((section, i) => (
            <div key={i}>
              <h4 className="font-medium mb-4 text-sm sm:text-base">
                {section.title}
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-gray-600">
                {section.links.map((link, idx) => (
                  <li
                    key={idx}
                    className="hover:text-black cursor-pointer transition"
                  >
                    {link}
                  </li>
                ))}
              </ul>
            </div>
          ))}

        </div>

        {/* DIVIDER */}
        <div className="border-t pt-6 flex flex-col md:flex-row justify-between items-center gap-4">

          {/* STATUS */}
          <div className="flex items-center gap-2 bg-gray-100 px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm">
            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
            All systems operational
          </div>

          {/* COPYRIGHT */}
          <p className="text-xs sm:text-sm text-gray-500 text-center md:text-right">
            © 2026 Structured Labs, Inc. All rights reserved.
          </p>

        </div>

      </div>
    </footer>
  );
}