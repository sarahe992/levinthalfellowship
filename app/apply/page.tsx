const timeline = [
  { phase: "Applications Open", when: "Fall semester" },
  { phase: "Applications Close", when: "November" },
  { phase: "Decisions Announced", when: "December" },
  { phase: "Fellowship Begins", when: "January" },
];

const whoShouldApply = [
  "BYU students (sophomore, junior, or senior standing)",
  "Any major welcome — no GPA requirement",
  "Passionate about entrepreneurship, venture capital, innovation, or social impact",
  "Ready to commit to a semester-long program plus one month in Mexico City",
  "Approximately 14 fellows selected per cohort from 150+ applicants",
];

export default function ApplyPage() {
  return (
    <>
      {/* Header */}
      <div className="bg-teal text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-36 pb-20 text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            Apply
          </h1>
          <p className="text-white/80 text-lg max-w-xl mx-auto">
            Applications are competitive and selective. If you&rsquo;re
            passionate about entrepreneurship and ready to invest in your
            development, we want to hear from you.
          </p>
        </div>
      </div>

      {/* Who Should Apply */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-teal text-center mb-12">
            Who Should Apply
          </h2>
          <div className="max-w-2xl mx-auto space-y-5">
            {whoShouldApply.map((item, i) => (
              <div key={i} className="flex items-start gap-4">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-teal flex items-center justify-center mt-0.5">
                  <svg
                    className="w-3.5 h-3.5 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.5}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </span>
                <p className="text-gray-700 text-lg leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Timeline */}
      <section className="py-24 bg-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-teal text-center mb-14">
            Application Timeline
          </h2>
          <div className="relative max-w-md mx-auto">
            <div className="absolute left-4 top-4 bottom-4 w-0.5 bg-teal/20" />
            <div className="space-y-10">
              {timeline.map((item, i) => (
                <div key={i} className="flex items-start gap-6 relative">
                  <div className="absolute left-0 w-8 h-8 rounded-full bg-teal text-white flex items-center justify-center text-sm font-bold flex-shrink-0">
                    {i + 1}
                  </div>
                  <div className="pl-12">
                    <div className="font-semibold text-gray-900">
                      {item.phase}
                    </div>
                    <div className="text-teal text-sm font-medium">
                      {item.when}
                    </div>
                  </div>
                </div>
              ))}
            </div>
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
            &ldquo;I was one of 11 students chosen from more than 150
            applicants. I am truly humbled to be given this opportunity and
            excited to see all this experience brings.&rdquo;
          </blockquote>
          <p className="text-teal font-medium text-sm tracking-wide">
            — Levinthal Fellow
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-forest text-white text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
            Ready to Apply?
          </h2>
          <p className="text-white/75 text-lg mb-10">
            Applications open each fall semester. Don&rsquo;t miss your window.
          </p>
          <a
            href="#"
            className="inline-block bg-white text-forest font-semibold px-10 py-4 rounded-md text-lg hover:bg-gray-100 transition-colors"
          >
            Apply Now
          </a>
        </div>
      </section>
    </>
  );
}
