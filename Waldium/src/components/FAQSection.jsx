import { useState } from "react";

const faqs = [
  {
    q: "How is Waldium different from AI writing tools like Jasper or ChatGPT?",
    a: "Waldium generates from your company's actual knowledge: documents, expert interviews, and continuous research.",
  },
  {
    q: "What are Riffs?",
    a: "Structured interviews with your subject matter experts to extract deep knowledge.",
  },
  {
    q: "How does Waldium help with AI-native discovery?",
    a: "It ensures your content is structured and discoverable across AI systems.",
  },
  {
    q: "How does the knowledge base work?",
    a: "It continuously builds and updates from your internal sources.",
  },
  {
    q: "Can I use my own domain?",
    a: "Yes, Waldium supports custom domains with hosting handled automatically.",
  },
  {
    q: "What does the Ideas feature do?",
    a: "It generates relevant content ideas based on your industry.",
  },
  {
    q: "Can I review content before publishing?",
    a: "Yes, you have full control before publishing.",
  },
  {
    q: "How does pricing work?",
    a: "Pricing depends on usage and features.",
  },
];

export default function FAQSection() {
  const [active, setActive] = useState(0);

  const toggle = (index) => {
    setActive(active === index ? null : index);
  };

  return (
    <section className="w-full py-20 md:py-24 bg-white">
      <div className="max-w-3xl md:max-w-4xl mx-auto px-4 sm:px-6">

        {/* Heading */}
        <div className="text-center mb-10 md:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-3">
            Frequently asked questions
          </h2>
          <p className="text-gray-600 text-sm sm:text-base">
            Everything you need to know about how Waldium works.
          </p>
        </div>

        {/* Accordion */}
        <div className="border rounded-xl overflow-hidden">

          {faqs.map((faq, i) => (
            <div key={i} className="border-b last:border-none">

              {/* Question */}
              <button
                onClick={() => toggle(i)}
                className={`w-full flex justify-between items-center px-4 sm:px-6 py-4 sm:py-5 text-left transition
                  ${active === i
                    ? "bg-black text-white"
                    : "bg-white text-gray-800 hover:bg-gray-50"
                  }`}
              >
                <span className="font-medium text-sm sm:text-base pr-4">
                  {faq.q}
                </span>

                {/* Icon */}
                <span
                  className={`text-sm transform transition-transform duration-300 ${
                    active === i ? "rotate-180" : ""
                  }`}
                >
                  ▼
                </span>
              </button>

              {/* Answer */}
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  active === i ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <div className="px-4 sm:px-6 py-4 text-xs sm:text-sm text-white bg-black leading-relaxed">
                  {faq.a}
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}