const companies = [
  { name: "Felix Pago", initial: "F" },
  { name: "Nexu", initial: "N" },
  { name: "Nasca", initial: "N" },
  { name: "Kinedu", initial: "K" },
  { name: "El Moro", initial: "E" },
];

const whatFellowsDo = [
  "Work as strategy consultants embedded inside fast-growing tech startups",
  "Gain international startup experience in a real entrepreneurial environment",
  "Live and work in one of Latin America's most dynamic cities",
];

export default function MexicoPage() {
  return (
    <>
      {/* Hero */}
      <div className="relative">
        <div className="h-80 md:h-[28rem] relative flex items-center justify-center">
          <div className="absolute inset-0 bg-gray-500" />
          <div className="absolute inset-0 bg-teal/80" />
          <div className="relative z-10 text-white text-center px-4 pt-16">
            <h1 className="font-serif text-4xl md:text-6xl font-bold mb-4">
              Mexico City
            </h1>
            <p className="text-white/85 text-lg max-w-xl mx-auto">
              Four weeks immersed in one of Latin America&rsquo;s most exciting
              startup ecosystems.
            </p>
          </div>
        </div>
      </div>

      {/* Section 1: The Experience */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-teal text-center mb-6">
            The Experience
          </h2>
          <p className="text-gray-500 text-lg text-center italic mb-14 max-w-2xl mx-auto">
            &ldquo;Going to class every week for a semester listening to some of
            the best founders in the country, followed by a 4-week externship in
            Mexico City, has been unforgettable.&rdquo;
          </p>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-teal/5 border border-teal/20 rounded-xl p-8">
              <div className="text-teal font-semibold text-xs uppercase tracking-widest mb-3">
                January – April
              </div>
              <h3 className="font-serif text-xl font-bold text-gray-900 mb-3">
                Remote from the U.S.
              </h3>
              <p className="text-gray-600 leading-relaxed">
                8–10 hours per week, embedded with a Mexico City–based tech
                startup as a strategy consultant. Begin building relationships
                and understanding your company before you arrive.
              </p>
            </div>
            <div className="bg-forest/5 border border-forest/20 rounded-xl p-8">
              <div className="text-forest font-semibold text-xs uppercase tracking-widest mb-3">
                May
              </div>
              <h3 className="font-serif text-xl font-bold text-gray-900 mb-3">
                Full-time in Mexico City
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Four weeks working in person at your startup — fully immersed
                in Mexico City&rsquo;s vibrant entrepreneurial culture and one
                of Latin America&rsquo;s most dynamic cities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Past Partner Companies */}
      <section className="py-24 bg-cream">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-teal text-center mb-4">
            Past Partner Companies
          </h2>
          <p className="text-gray-500 text-center mb-14">
            Fellows have worked with some of Mexico City&rsquo;s most exciting
            startups.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            {companies.map((company) => (
              <div
                key={company.name}
                className="bg-white border border-gray-200 rounded-xl px-8 py-6 min-w-[148px] text-center shadow-sm hover:shadow-md hover:border-teal/40 transition-all"
              >
                <div className="w-12 h-12 bg-teal/10 rounded-full mx-auto mb-3 flex items-center justify-center">
                  <span className="text-teal font-bold">{company.initial}</span>
                </div>
                <span className="text-gray-700 font-medium text-sm">
                  {company.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: What Fellows Do */}
      <section className="py-24 bg-teal text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-center mb-14">
            What Fellows Do
          </h2>
          <div className="space-y-6 max-w-2xl mx-auto">
            {whatFellowsDo.map((item, i) => (
              <div key={i} className="flex items-start gap-5">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-white/20 flex items-center justify-center mt-0.5">
                  <svg
                    className="w-4 h-4 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </span>
                <p className="text-white/90 text-lg leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Testimonial */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <svg
            className="w-12 h-12 text-teal mx-auto mb-6 opacity-25"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
          </svg>
          <blockquote className="font-serif text-xl md:text-2xl text-gray-800 leading-relaxed italic mb-6">
            &ldquo;The 4-week internship in Mexico City was one of the most
            inspiring, growth-filled experiences I&rsquo;ve had, both
            professionally and personally.&rdquo;
          </blockquote>
          <p className="text-teal font-medium text-sm tracking-wide">
            — Levinthal Fellow
          </p>
        </div>
      </section>
    </>
  );
}
