import Link from "next/link";
import fellowsData from "@/data/fellows.json";

interface Fellow {
  name: string;
  cohort: number;
  role: string;
  linkedin: string;
  photo: string;
  major: string;
  bio: string;
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function FellowCard({ fellow }: { fellow: Fellow }) {
  return (
    <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow text-center flex flex-col items-center">
      {fellow.photo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={fellow.photo}
          alt={fellow.name}
          className="w-16 h-16 rounded-full mb-3 object-cover"
        />
      ) : (
        <div className="w-16 h-16 rounded-full bg-teal/10 mb-3 flex items-center justify-center flex-shrink-0">
          <span className="text-teal font-semibold text-sm">
            {getInitials(fellow.name)}
          </span>
        </div>
      )}
      <h3 className="font-semibold text-gray-900 text-sm leading-snug mb-1">
        {fellow.name}
      </h3>
      {fellow.major && (
        <p className="text-gray-400 text-xs mb-1">{fellow.major}</p>
      )}
      {fellow.role && (
        <p className="text-teal text-xs font-medium mb-2">{fellow.role}</p>
      )}
      {fellow.bio && (
        <p className="text-gray-500 text-xs leading-relaxed mb-3 line-clamp-3">
          {fellow.bio}
        </p>
      )}
      {fellow.linkedin && (
        <Link
          href={fellow.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-teal hover:text-teal-dark text-xs font-medium transition-colors mt-auto"
        >
          <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
          </svg>
          LinkedIn
        </Link>
      )}
    </div>
  );
}

function PlaceholderCard() {
  return (
    <div className="bg-white rounded-xl p-5 border border-gray-100 opacity-40 flex flex-col items-center">
      <div className="w-16 h-16 rounded-full bg-gray-200 mb-3" />
      <div className="h-3 bg-gray-200 rounded w-20 mb-2" />
      <div className="h-2.5 bg-gray-100 rounded w-14" />
    </div>
  );
}

export default function FellowsPage() {
  const fellows = fellowsData as Fellow[];

  const cohortYears = [...new Set(fellows.map((f) => f.cohort))].sort(
    (a, b) => b - a
  );

  return (
    <>
      {/* Header */}
      <div className="bg-teal text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-36 pb-20 text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            The Fellows
          </h1>
          <p className="text-white/80 text-lg">
            Meet the Levinthal Fellows — a community of entrepreneurs, builders,
            and leaders.
          </p>
        </div>
      </div>

      {/* Directory */}
      <div className="py-20 bg-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {cohortYears.map((year) => {
            const cohortFellows = fellows.filter((f) => f.cohort === year);
            const placeholderCount = Math.max(0, 14 - cohortFellows.length);

            return (
              <div key={year} className="mb-16">
                <div className="flex items-center gap-4 mb-8">
                  <h2 className="font-serif text-2xl font-bold text-teal whitespace-nowrap">
                    Class of {year}
                  </h2>
                  <div className="flex-1 h-px bg-teal/20" />
                  <span className="text-gray-400 text-sm whitespace-nowrap">
                    {cohortFellows.length} of 14 fellows
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7 gap-4">
                  {cohortFellows.map((fellow) => (
                    <FellowCard key={fellow.name} fellow={fellow} />
                  ))}
                  {Array.from({ length: placeholderCount }).map((_, i) => (
                    <PlaceholderCard key={`ph-${year}-${i}`} />
                  ))}
                </div>
              </div>
            );
          })}

          <p className="text-center text-gray-400 text-sm mt-4">
            Fellow profiles are added as data becomes available. To update the
            directory, edit{" "}
            <code className="bg-gray-100 px-1 rounded text-xs">
              /data/fellows.json
            </code>
            .
          </p>
        </div>
      </div>
    </>
  );
}
