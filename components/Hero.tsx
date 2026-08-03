import Image from "next/image";
import Link from "next/link";

const STATS = [
  { value: "200+", label: "Active Members" },
  { value: "8", label: "Teams" },
  { value: "3", label: "Premierships" },
  { value: "15+", label: "Years in Tarneit" },
];

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-[90vh] items-center pt-[68px]">
      <Image
        src="/images/tncc-seniors3.jpeg"
        alt="Tarneit North Cricket Club senior squad on a sunny match day"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Navy wash: heavy on the left for text legibility, clearing to the right. */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(13,27,46,0.92) 0%, rgba(13,27,46,0.86) 38%, rgba(13,27,46,0.6) 68%, rgba(13,27,46,0.2) 100%)",
        }}
      />

      <div className="container-tncc relative z-10 py-20 sm:py-24">
        <div className="max-w-2xl animate-fade-in">
          <span className="inline-flex items-center rounded-full bg-gold px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-navy">
            🏆 Season 2026/27 Now Open
          </span>

          <h1
            className="mt-7 font-display leading-[0.86] tracking-wide text-white"
            style={{ fontSize: "clamp(3.5rem, 11vw, 6.5rem)" }}
          >
            <span className="block">Learn.</span>
            <span className="block text-gold">Play.</span>
            <span className="block">Win.</span>
          </h1>

          <p className="mt-6 text-sm font-semibold uppercase tracking-[0.3em] text-gold sm:text-base">
            Tarneit North Cricket Club
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
            We are the heartbeat of cricket in Melbourne&apos;s west. A welcoming,
            competitive, and community-driven club for all ages — from first-timers
            to seasoned players.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Link href="#join" className="btn-gold">
              Register Your Interest
            </Link>
            <Link href="#programs" className="btn-outline">
              View Programs
            </Link>
          </div>

          <dl className="mt-14 grid grid-cols-2 gap-y-8 sm:grid-cols-4">
            {STATS.map((stat) => (
              <div key={stat.label} className="border-l-2 border-gold pl-4">
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="block font-display text-4xl leading-none tracking-wide text-gold sm:text-5xl">
                    {stat.value}
                  </span>
                  <span className="mt-1.5 block text-[11px] font-medium uppercase tracking-[0.16em] text-white/70">
                    {stat.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
