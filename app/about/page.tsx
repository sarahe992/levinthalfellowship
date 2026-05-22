const books = [
  "Frankenstein",
  "The Fish That Ate the Whale",
  "Endurance",
  "Yentl",
  "Franchise: The Golden Arches in Black America",
  "The Lorax",
  "The Wizard of Oz",
];

const howItWorks = [
  "Weekly Tuesday evening seminar taught by Mike Levinthal, sometimes hosted at his home in Park City",
  "One book per week studied through an entrepreneurial lens",
  "Weekly guest speakers: successful founders, CEOs, and investors from Mike's network",
  "Remote internship with a Mexico City startup (January–April, 8–10 hrs/week)",
  "One month in person in Mexico City (May, full-time)",
];

const testimonials = [
  {
    quote:
      "This fellowship was transformative. Mike is an incredible mentor and changed the course of my entrepreneurial journey. Learning from him, his deep network, and especially others in the cohort who I consider some of the brightest people on BYU campus, was the highlight of my college career.",
  },
  {
    quote:
      "Having the opportunity to participate in the Levinthal Fellowship last year was genuinely one of the best parts of my undergraduate experience. I learned from some of the brightest students on campus and met inspiring, successful entrepreneurs every week.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Page Header */}
      <div className="bg-teal text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-36 pb-20 text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            About the Fellowship
          </h1>
          <p className="text-white/80 text-lg max-w-xl mx-auto">
            A world-class mentorship program built on literature, leadership,
            and real-world experience.
          </p>
        </div>
      </div>

      {/* Section 1: The Fellowship */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* LF crest placeholder */}
          <div className="w-20 h-20 rounded-full bg-teal/10 border-2 border-teal/20 flex items-center justify-center mx-auto mb-8">
            <span className="font-serif text-2xl font-bold text-teal">LF</span>
          </div>
          <h2 className="font-serif text-3xl font-bold text-teal mb-6">
            The Fellowship
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed max-w-3xl mx-auto">
            The Levinthal Fellowship is an entrepreneurship mentoring program
            created by Michael Levinthal, a venture capitalist with over 40
            years of investing experience in Silicon Valley and Utah. Fellows
            study literature through an entrepreneurial lens, learn principles
            of leadership and team building, and are mentored by world-class
            entrepreneurs.
          </p>
        </div>
      </section>

      {/* Section 2: How It Works */}
      <section className="py-24 bg-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-teal text-center mb-12">
            How It Works
          </h2>
          <div className="space-y-4 max-w-2xl mx-auto">
            {howItWorks.map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-4 bg-white rounded-xl p-5 shadow-sm"
              >
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-teal text-white text-sm font-bold flex items-center justify-center">
                  {i + 1}
                </span>
                <p className="text-gray-700 leading-relaxed pt-0.5">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Reading List */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-teal text-center mb-4">
            Reading List
          </h2>
          <p className="text-gray-500 text-center mb-12">
            Each book is studied through the lens of entrepreneurship and
            leadership.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {books.map((book) => (
              <div key={book} className="group flex flex-col">
                <div className="aspect-[2/3] bg-teal/8 border border-teal/15 rounded-lg mb-3 flex items-center justify-center p-4 group-hover:bg-teal/15 transition-colors">
                  <span className="text-teal text-center text-sm font-medium leading-snug">
                    {book}
                  </span>
                </div>
                <p className="text-gray-600 text-xs font-medium text-center leading-snug">
                  {book}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Mike Levinthal */}
      <section className="py-24 bg-teal text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-center mb-16">
            Mike Levinthal
          </h2>
          <div className="flex flex-col md:flex-row items-center gap-12 md:gap-16">
            <div className="flex-shrink-0 flex flex-col items-center gap-5">
              <div className="w-48 h-48 rounded-full bg-white/20 border-2 border-white/30 flex items-center justify-center">
                <span className="text-white/50 text-sm">Photo</span>
              </div>
              {/* Levinthal Capital logo placeholder */}
              <div className="bg-white/10 border border-white/20 rounded-lg px-6 py-3 text-center">
                <p className="text-white/60 text-xs uppercase tracking-wider mb-0.5">
                  Managing Director
                </p>
                <p className="text-white font-semibold text-sm">
                  Levinthal Capital
                </p>
              </div>
            </div>
            <div>
              <p className="text-white/90 text-lg leading-relaxed">
                Michael Levinthal is a venture capitalist and managing director
                at Mayfield Fund, one of Silicon Valley&rsquo;s premier
                early-stage venture firms, with over 40 years of investing
                experience. He has backed some of the most transformative
                technology companies in the world. Through the Levinthal
                Fellowship, he brings his network, experience, and passion for
                mentorship directly to the next generation of entrepreneurs and
                leaders.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Testimonials */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-teal text-center mb-12">
            Fellow Voices
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-cream rounded-xl p-8">
                <svg
                  className="w-8 h-8 text-teal mb-5 opacity-30"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <p className="text-gray-700 italic leading-relaxed font-serif text-lg">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <p className="mt-5 text-teal font-medium text-sm tracking-wide">
                  — Levinthal Fellow
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
