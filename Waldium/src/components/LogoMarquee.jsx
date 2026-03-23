export default function LogoMarquee() {
  const logos = [
    "tern",
    "lancey",
    "loanblocks",
    "persanaAI",
    "pure global",
    "saphira",
    "mocha",
  ];

  return (
    <section className="w-full py-10 sm:py-12 bg-white overflow-hidden">

      <p className="text-center text-xs sm:text-sm tracking-widest text-gray-400 mb-8">
        TRUSTED BY THE BEST
      </p>

      <div className="relative w-full overflow-hidden">

        {/* Fade edges (IMPORTANT) */}
        <div className="pointer-events-none absolute left-0 top-0 h-full w-16 sm:w-24 bg-gradient-to-r from-white to-transparent z-10"></div>
        <div className="pointer-events-none absolute right-0 top-0 h-full w-16 sm:w-24 bg-gradient-to-l from-white to-transparent z-10"></div>

        {/* Marquee */}
        <div className="flex w-max gap-10 sm:gap-16 animate-marquee">

          {/* First set */}
          {logos.map((logo, i) => (
            <div
              key={i}
              className="text-gray-400 text-base sm:text-lg md:text-xl font-semibold whitespace-nowrap"
            >
              {logo}
            </div>
          ))}

          {/* Duplicate set */}
          {logos.map((logo, i) => (
            <div
              key={"dup-" + i}
              className="text-gray-400 text-base sm:text-lg md:text-xl font-semibold whitespace-nowrap"
            >
              {logo}
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}