import Link from "next/link";

type FeeLine = {
  label: string;
  amount: string;
};

type FeeGroup = {
  eyebrow: string;
  title: string;
  competition: string;
  lines: FeeLine[];
  total: string;
  totalNote: string;
  matchFee: string;
  notes: string[];
};

const GROUPS: FeeGroup[] = [
  {
    eyebrow: "Ages U8 – U18",
    title: "Juniors",
    competition: "WRJCA Junior Competitions",
    lines: [
      { label: "Club membership", amount: "$175" },
      { label: "Uniform — shirt, pant, cap, jacket", amount: "$85" },
    ],
    total: "$260",
    totalNote: "or $175 if you already own the uniform",
    matchFee: "$10 per game",
    notes: [
      "Training is Thursdays from 6:00 PM.",
      "Occasional parent volunteering on training and match days is mandatory. If you'd like to be a team manager for your child's team, and you're suitable, the $175 club registration fee is refunded.",
      "We register for a competition once we have the minimum players required. If we can't reach the minimum for your child's age group or preferred day, we refund your registration fee.",
    ],
  },
  {
    eyebrow: "Ages 18+",
    title: "Seniors",
    competition: "Synthetic Competitions — Saturday & Sunday",
    lines: [
      { label: "Club membership", amount: "$175" },
      { label: "Frogbox", amount: "$55" },
      { label: "Uniform — new players", amount: "$85" },
    ],
    total: "$315",
    totalNote: "or $230 if you already own the uniform",
    matchFee: "$15 per game",
    notes: [
      "Turf competition registration is higher — approximately $500 including separate uniforms, and a bit more if you play both Saturday and Sunday turf. The difference is collected closer to the season start date.",
      "Spots in Saturday afternoon competitions are limited, and very limited in Saturday afternoon turf.",
      "Day and competition-type preferences are considered, but players may be placed Saturday or Sunday, synthetic or turf, based on suitability and ground availability.",
    ],
  },
];

const AGE_GROUPS = [
  { group: "Under 8", born: "1 Sep 2019 – 31 Aug 2020" },
  { group: "Under 10", born: "1 Sep 2016 – 31 Aug 2019" },
  { group: "Under 11", born: "1 Sep 2015 – 31 Aug 2016" },
  { group: "Under 13", born: "1 Sep 2013 – 31 Aug 2015" },
  { group: "Under 15", born: "1 Sep 2011 – 31 Aug 2013" },
  { group: "Under 17", born: "1 Mar 2009 – 31 Aug 2011" },
  { group: "Under 18", born: "1 Sep 2008 – 29 Feb 2009" },
];

export default function Fees() {
  return (
    <section id="fees" className="bg-offwhite py-20 sm:py-24">
      <div className="container-tncc">
        <span className="section-label">Registration &amp; Fees</span>
        <h2 className="section-title text-navy">Summer 2026/27 Season</h2>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-navy/70">
          Registrations run <strong className="font-semibold text-navy">1 October 2026 to 31 March 2027</strong>.
          Register as a player, coach, or team manager.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-2">
          {GROUPS.map((group) => (
            <div
              key={group.title}
              className="flex flex-col rounded-xl border border-navy/10 bg-white p-7 shadow-card sm:p-8"
            >
              <span className="inline-flex w-fit rounded-full bg-gold px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-navy">
                {group.eyebrow}
              </span>

              <h3 className="mt-4 font-display text-4xl leading-none tracking-wide text-navy">
                {group.title}
              </h3>
              <p className="mt-1.5 text-sm font-medium text-clubblue">{group.competition}</p>

              <dl className="mt-6 space-y-2.5 border-t border-navy/10 pt-5">
                {group.lines.map((line) => (
                  <div key={line.label} className="flex items-baseline justify-between gap-4">
                    <dt className="text-[15px] text-navy/70">{line.label}</dt>
                    <dd className="shrink-0 font-semibold text-navy">{line.amount}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-5 rounded-lg border-l-4 border-gold bg-offwhite px-5 py-4">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-navy/60">
                    Season total
                  </span>
                  <span className="font-display text-3xl leading-none tracking-wide text-navy">
                    {group.total}
                  </span>
                </div>
                <p className="mt-1.5 text-[13px] text-navy/55">{group.totalNote}</p>
              </div>

              <p className="mt-4 text-[15px] text-navy/70">
                <span className="font-semibold text-navy">Match fee:</span> {group.matchFee}
              </p>

              <ul className="mt-5 flex-1 space-y-3 border-t border-navy/10 pt-5">
                {group.notes.map((note) => (
                  <li key={note} className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="mt-1 text-xs text-gold">
                      ●
                    </span>
                    <span className="text-[14px] leading-relaxed text-navy/65">{note}</span>
                  </li>
                ))}
              </ul>

              <Link href="#join" className="btn-navy mt-7 w-full">
                Register {group.title}
              </Link>
            </div>
          ))}
        </div>

        {/* Junior age groups */}
        <div className="mt-14">
          <h3 className="font-display text-3xl tracking-wide text-navy">
            Junior Age Groups — 2026/27
          </h3>
          <p className="mt-2 text-[15px] text-navy/65">
            Find your child&apos;s age group by date of birth.
          </p>

          <div className="mt-6 overflow-x-auto rounded-xl border border-navy/10">
            <table className="w-full min-w-[420px] border-collapse text-left">
              <thead>
                <tr className="bg-navy text-white">
                  <th className="px-5 py-3.5 text-xs font-bold uppercase tracking-[0.14em]">
                    Age Group
                  </th>
                  <th className="px-5 py-3.5 text-xs font-bold uppercase tracking-[0.14em]">
                    Date of Birth
                  </th>
                </tr>
              </thead>
              <tbody>
                {AGE_GROUPS.map((row, index) => (
                  <tr
                    key={row.group}
                    className={index % 2 === 1 ? "bg-offwhite" : "bg-white"}
                  >
                    <td className="px-5 py-3.5 font-semibold text-navy">{row.group}</td>
                    <td className="px-5 py-3.5 text-navy/70">{row.born}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
