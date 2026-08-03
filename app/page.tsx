import Image from "next/image";
import Link from "next/link";

import Fees from "@/components/Fees";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import Hero from "@/components/Hero";
import JoinForm from "@/components/JoinForm";
import Navbar from "@/components/Navbar";
import NewsCard, { type NewsItem } from "@/components/NewsCard";
import ProgramCard, { type Program } from "@/components/ProgramCard";
import Reveal from "@/components/Reveal";
import SchedulePill, { type ScheduleSlot } from "@/components/SchedulePill";

const PROGRAMS: Program[] = [
  {
    image: "/images/tncc-blast-coaching.jpg",
    alt: "Cricket Blast coach with young players at Tarneit North",
    tag: "Ages 5–8",
    title: "Cricket Blast",
    body: "Cricket Australia's entry-level program to get young children moving and falling in love with cricket. Fun games, mini-drills, big smiles — no experience needed.",
  },
  {
    image: "/images/tncc-juniors1.jpg",
    alt: "Tarneit North junior team on the ground",
    tag: "U8 – U18",
    title: "Junior Cricket",
    body: "Weekend matches in the WRJCA competitions, Thursday night training, and qualified coaches. Our junior program develops real cricket skills in a supportive environment where kids grow in confidence and compete with pride.",
  },
  {
    image: "/images/tncc-girls.jpg",
    alt: "Girls cricket team at Tarneit North Cricket Club",
    tag: "Girls Program",
    title: "Girls Cricket",
    body: "A fast-growing program welcoming girls of all ages and abilities. We are building a strong, fun and supportive environment where girls thrive on and off the pitch.",
  },
  {
    image: "/images/tncc-seniors2.jpeg",
    alt: "Tarneit North senior players during a match",
    tag: "18+",
    title: "Senior Cricket",
    body: "Compete in synthetic and turf competitions across Saturday and Sunday. Whether you're a gun batsman or a weekend warrior, we have a place and a premiership to chase.",
  },
];

const ABOUT_POINTS = [
  "Qualified Cricket Australia accredited coaches",
  "Multiple competition grades for all skill levels",
  "One of Melbourne's most diverse and multicultural clubs",
  "Equipment provided — no need to buy gear to try us out",
  "Strong junior pathway leading to senior cricket",
  "Social events, end-of-season nights, and a real community feel",
];

const JUNIOR_POINTS = [
  "Age-group teams from Under 8 to Under 18 in the WRJCA competitions",
  "Professional coaching drills and match practice",
  "Junior selection into representative cricket pathways",
  "A fun, safe, and inclusive environment every session",
];

const SCHEDULE: ScheduleSlot[] = [
  { day: "Thursday", time: "6:00 PM", type: "Junior Training" },
  { day: "Saturday", time: "Match Day", type: "Seniors & Juniors" },
  { day: "Sunday", time: "Match Day", type: "Senior Competition" },
  { day: "Season", time: "Oct – Mar", type: "2026/27 Summer" },
];

const NEWS: NewsItem[] = [
  {
    image: "/images/tncc-seniors3.jpeg",
    alt: "Tarneit North senior squad ahead of the new season",
    badge: "Season Update",
    title: "2026/27 Season Registrations Now Open",
    body: "Senior and junior registrations are open for the summer season, 1 October 2026 to 31 March 2027. Saturday afternoon spots are limited — lock yours in early.",
  },
  {
    image: "/images/tncc-girls.jpg",
    alt: "Girls cricket players training at the club",
    badge: "Girls Cricket",
    title: "Girls Program Growing Strong",
    body: "Our girls program continues to grow with more players than ever joining this season. New training slots added to meet demand.",
  },
  {
    image: "/images/tncc-blast-coaching.jpg",
    alt: "Cricket Blast session for kids aged five to eight",
    badge: "Cricket Blast",
    title: "Cricket Blast Returns for the New Season",
    body: "The popular Cricket Blast program is back for kids aged 5–8. Register now — sessions fill up quickly every year.",
  },
];

const JOIN_INFO = [
  {
    icon: "👶",
    title: "All Levels Welcome",
    body: "Never held a bat? No worries. Our coaches start you from day one.",
  },
  {
    icon: "💰",
    title: "Clear, Upfront Fees",
    body: "Juniors from $175, seniors from $230 for the season — every cost listed, no surprises.",
  },
  {
    icon: "🎒",
    title: "Gear Provided",
    body: "Club gear available so you can try before you invest in your own.",
  },
  {
    icon: "🤝",
    title: "Real Community",
    body: "People who genuinely love cricket and love Tarneit North.",
  },
];

const STRIP_ITEMS = [
  "🏏 All Ages Welcome",
  "🌍 Inclusive Community",
  "🏅 Competitive & Social",
  "📍 Tarneit, VIC 3029",
];

function CheckItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <span
        aria-hidden="true"
        className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold text-[11px] font-bold text-navy"
      >
        ✓
      </span>
      <span className="text-[15px] leading-relaxed text-navy/75">{children}</span>
    </li>
  );
}

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />

        {/* Strip banner */}
        <div className="w-full bg-gold py-3.5">
          <div className="container-tncc flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-[13px] font-semibold text-navy sm:text-sm">
            {STRIP_ITEMS.map((item, index) => (
              <span key={item} className="whitespace-nowrap">
                {item}
                {index < STRIP_ITEMS.length - 1 && (
                  <span aria-hidden="true" className="px-2 text-navy/50">
                    ·
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>

        {/* Programs */}
        <section id="programs" className="bg-offwhite py-20 sm:py-24">
          <div className="container-tncc">
            <span className="section-label">Our Programs</span>
            <h2 className="section-title text-navy">Cricket For Every Age</h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-navy/70">
              From the first swing of a plastic bat to chasing down a grand final
              total — there is a pathway at Tarneit North for everyone.
            </p>

            <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2">
              {PROGRAMS.map((program, index) => (
                <Reveal key={program.title} delay={index * 90} className="h-full">
                  <ProgramCard {...program} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="bg-white py-20 sm:py-24">
          <div className="container-tncc grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <div className="relative h-[420px] w-full overflow-hidden rounded-[10px] shadow-card">
                <Image
                  src="/images/tncc-seniors4.jpeg"
                  alt="Tarneit North Cricket Club members together at the ground"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            </Reveal>

            <Reveal delay={120}>
              <span className="section-label">About Us</span>
              <h2 className="section-title text-navy">More Than a Cricket Club</h2>
              <p className="mt-5 text-base leading-relaxed text-navy/70">
                Tarneit North Cricket Club has been part of Melbourne&apos;s west for
                over 15 years. We&apos;ve grown from a small group of passionate
                cricketers into one of the area&apos;s most active community clubs.
              </p>

              <ul className="mt-7 space-y-3.5">
                {ABOUT_POINTS.map((point) => (
                  <CheckItem key={point}>{point}</CheckItem>
                ))}
              </ul>

              <Link href="#join" className="btn-gold mt-9">
                Join the Club
              </Link>
            </Reveal>
          </div>
        </section>

        <Gallery />

        {/* Junior spotlight */}
        <section id="juniors" className="bg-offwhite py-20 sm:py-24">
          <div className="container-tncc grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal className="order-2 lg:order-1">
              <span className="section-label">Junior Development</span>
              <h2 className="section-title text-navy">Building Tomorrow&apos;s Cricketers</h2>
              <p className="mt-5 text-base leading-relaxed text-navy/70">
                Our junior program is the backbone of the club. We invest in young
                players with structured coaching, weekend competition, and a clear
                pathway into senior cricket.
              </p>

              <ul className="mt-7 space-y-3.5">
                {JUNIOR_POINTS.map((point) => (
                  <CheckItem key={point}>{point}</CheckItem>
                ))}
              </ul>

              <Link href="#join" className="btn-navy mt-9">
                Register a Junior
              </Link>
            </Reveal>

            <Reveal delay={120} className="order-1 lg:order-2">
              <div className="relative h-[400px] w-full overflow-hidden rounded-[10px] shadow-card">
                <Image
                  src="/images/tncc-juniors3.jpeg"
                  alt="Tarneit North juniors during a training session"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
        </section>

        {/* Training schedule */}
        <section
          id="schedule"
          className="bg-gradient-to-br from-navy via-[#12294a] to-clubblue py-20 sm:py-24"
        >
          <div className="container-tncc text-center">
            <h2 className="section-title text-white">
              2026/27 Season Training Schedule
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/70">
              All are welcome — bring your boots and a water bottle. First session is
              free.
            </p>

            <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {SCHEDULE.map((slot, index) => (
                <Reveal key={slot.day} delay={index * 90} className="h-full">
                  <SchedulePill {...slot} />
                </Reveal>
              ))}
            </div>

            <Link href="#join" className="btn-gold mt-12">
              Lock In Your Spot
            </Link>
          </div>
        </section>

        <Fees />

        {/* News */}
        <section id="news" className="bg-white py-20 sm:py-24">
          <div className="container-tncc">
            <span className="section-label">Latest</span>
            <h2 className="section-title text-navy">Club News &amp; Announcements</h2>

            <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {NEWS.map((item, index) => (
                <Reveal key={item.title} delay={index * 90} className="h-full">
                  <NewsCard {...item} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Join / register */}
        <section id="join" className="bg-offwhite py-20 sm:py-24">
          <div className="container-tncc grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-14">
            <div>
              <span className="section-label">Get Involved</span>
              <h2 className="section-title text-navy">Play With Us This Season</h2>
              <p className="mt-4 text-base leading-relaxed text-navy/70">
                Whether you&apos;re chasing your first game or your next premiership,
                there&apos;s a spot for you at Tarneit North.
              </p>

              <div className="mt-9 space-y-4">
                {JOIN_INFO.map((info, index) => (
                  <Reveal key={info.title} delay={index * 80}>
                    <div className="rounded-lg border-l-4 border-gold bg-white p-5 shadow-card transition-transform duration-300 hover:translate-x-1">
                      <h3 className="text-base font-bold text-navy">
                        <span aria-hidden="true" className="mr-2">
                          {info.icon}
                        </span>
                        {info.title}
                      </h3>
                      <p className="mt-1.5 text-[15px] leading-relaxed text-navy/70">
                        {info.body}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <Reveal delay={120}>
              <JoinForm />
            </Reveal>
          </div>
        </section>

        {/* Sponsors */}
        <section id="sponsors" className="bg-offwhite pb-20 sm:pb-24">
          <div className="container-tncc text-center">
            <span className="section-label">Our Sponsors &amp; Partners</span>
            <h2 className="font-display text-3xl tracking-wide text-navy sm:text-4xl">
              Backed By Our Local Community
            </h2>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-5">
              {[0, 1, 2, 3].map((index) => (
                <div
                  key={index}
                  className="flex h-24 min-w-[140px] flex-1 basis-[140px] items-center justify-center rounded-lg border border-navy/10 bg-white px-6 sm:flex-none sm:basis-auto"
                >
                  <span className="text-sm font-medium text-navy/35">
                    Your Logo Here
                  </span>
                </div>
              ))}
            </div>

            <p className="mt-8 text-sm text-navy/55">
              Interested in partnering with us?{" "}
              <Link href="#join" className="font-semibold text-clubblue hover:text-teal">
                Get in touch
              </Link>
              .
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
