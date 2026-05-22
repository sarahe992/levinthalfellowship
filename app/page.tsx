import Link from "next/link";

const stats = [
  { stat: "14", label: "Fellows selected per cohort" },
  { stat: "150+", label: "Applicants per cycle" },
  { stat: "40+", label: "Years of Silicon Valley experience" },
  { stat: "1 month", label: "In Mexico City" },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center">
        <div className="absolute inset-0 bg-gray-500" />
        <div className="absolute inset-0 bg-teal/85" />
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4 pt-16">
          <p className="text-white/70 uppercase tracking-[0.2em] text-xs font-medium mb-6">
            The Levinthal Fellowship
          </p>
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-8">
            Learn from the best.
            <br />
            Work in Mexico.
            <br />
            Change your trajectory.
          </h1>
          <p className="text-lg md:text-xl mb-10 text-white/85 max-w-2xl mx-auto leading-relaxed">
            A semester-long mentorship program for students passionate about
            entrepreneurship, venture capital, and innovation.
          </p>
          <Link
            href="/apply"
            className="inline-block bg-white text-teal font-semibold px-8 py-4 rounded-md text-base md:text-lg hover:bg-gray-100 transition-colors"
          >
            Apply Now
          </Link>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 animate-bounce">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </section>

      {/* What is the Fellowship */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-teal mb-6">
            What is the Levinthal Fellowship?
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed max-w-3xl mx-auto">
            The Levinthal Fellowship is an entrepreneurship mentoring program
            created by Michael Levinthal, a venture capitalist. Fellows study
            literature through an entrepreneurial lens, learn principles of
            leadership and team building, and are mentored by world-class
            entrepreneurs. In addition to a semester-long course, fellows spend
            a month in Mexico City working internationally at a company of their
            choice.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-teal-light">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
            {stats.map((item) => (
              <div key={item.stat} className="text-center">
                <div className="font-serif text-4xl md:text-5xl font-bold text-teal mb-2">
                  {item.stat}
                </div>
                <div className="text-gray-600 text-sm leading-snug">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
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
            &ldquo;The Levinthal Fellowship was genuinely life changing for me.
            It&rsquo;s rare to be surrounded by entrepreneurs and tech leaders
            who not only know how to build impactful companies, but who also
            care deeply about why those companies should exist.&rdquo;
          </blockquote>
          <p className="text-teal font-medium text-sm tracking-wide">
            — Levinthal Fellow
          </p>
        </div>
      </section>

      {/* Content Teasers */}
      <section className="py-24 bg-cream">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <Link
              href="/mexico"
              className="group block bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
            >
              <div className="h-52 bg-teal/15 flex items-center justify-center">
                <span className="font-serif text-3xl font-bold text-teal/40">
                  México
                </span>
              </div>
              <div className="p-7">
                <h3 className="font-serif text-xl font-bold text-gray-900 mb-2 group-hover:text-teal transition-colors">
                  A Month in Mexico City
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  Fellows spend four weeks embedded in Mexico City&rsquo;s most
                  exciting tech startups, gaining real international experience
                  in one of Latin America&rsquo;s most dynamic cities.
                </p>
                <span className="text-teal text-sm font-medium group-hover:underline">
                  Learn more →
                </span>
              </div>
            </Link>

            <Link
              href="/fellows"
              className="group block bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow"
            >
              <div className="h-52 bg-forest/10 flex items-center justify-center">
                <span className="font-serif text-3xl font-bold text-forest/30">
                  Fellows
                </span>
              </div>
              <div className="p-7">
                <h3 className="font-serif text-xl font-bold text-gray-900 mb-2 group-hover:text-teal transition-colors">
                  Meet the Fellows
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  A tight-knit community of entrepreneurs, builders, and
                  leaders — selected from hundreds of applicants across
                  BYU&rsquo;s most ambitious students.
                </p>
                <span className="text-teal text-sm font-medium group-hover:underline">
                  Meet the cohort →
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-forest text-white text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-3">
            Applications close every November.
          </h2>
          <p className="text-white/75 text-lg mb-10">
            Don&rsquo;t miss your chance.
          </p>
          <Link
            href="/apply"
            className="inline-block bg-white text-forest font-semibold px-8 py-4 rounded-md text-lg hover:bg-gray-100 transition-colors"
          >
            Apply Now
          </Link>
        </div>
      </section>
    </>
  );
}
