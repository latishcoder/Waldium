export default function TestimonialMarquee() {
  const testimonials = [
    {
      name: "Adi Patel",
      company: "LANCEY",
      text: "For a developer-first company like ours, credibility comes from how and where our content shows up...",
    },
    {
      name: "Dave Song",
      company: "TERN",
      text: "We set up our blog on Waldium in no time, and it immediately felt different...",
    },
    {
      name: "Tom Tang",
      company: "ABAKA AI",
      text: "With Waldium, we finally have a content platform that reflects the quality...",
    },
    {
      name: "Rush Shah",
      company: "PERSANA AI",
      text: "Waldium's API made it easy to publish content directly into our workflow...",
    },
  ];

  return (
    <section className="w-full py-16 md:py-20 bg-white overflow-hidden">

      <h2 className="text-center text-2xl sm:text-3xl md:text-4xl font-semibold mb-10 md:mb-12">
        Real results from companies using Waldium
      </h2>

      <div className="relative overflow-hidden">

        {/* Fade edges */}
        <div className="pointer-events-none absolute left-0 top-0 h-full w-16 sm:w-24 bg-gradient-to-r from-white to-transparent z-10"></div>
        <div className="pointer-events-none absolute right-0 top-0 h-full w-16 sm:w-24 bg-gradient-to-l from-white to-transparent z-10"></div>

        <div className="flex w-max gap-6 sm:gap-8 animate-marquee">

          {/* First set */}
          {testimonials.map((t, i) => (
            <Card key={i} data={t} />
          ))}

          {/* Duplicate set */}
          {testimonials.map((t, i) => (
            <Card key={"dup-" + i} data={t} />
          ))}

        </div>
      </div>
    </section>
  );
}

function Card({ data }) {
  return (
    <div className="min-w-[260px] sm:min-w-[300px] md:min-w-[350px] max-w-[260px] sm:max-w-[300px] md:max-w-[350px] bg-white border rounded-xl p-5 sm:p-6 shadow-sm relative">

      {/* Corner Borders */}
      <span className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-black"></span>
      <span className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-black"></span>
      <span className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-black"></span>
      <span className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-black"></span>

      <div className="mb-4">
        <p className="font-semibold text-sm sm:text-base">{data.name}</p>
        <p className="text-[10px] sm:text-xs text-gray-400">{data.company}</p>
      </div>

      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
        "{data.text}"
      </p>
    </div>
  );
}