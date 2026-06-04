import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SearchBar } from "@/components/SearchBar";
import { SubjectCard } from "@/components/SubjectCard";
import { TutorCard } from "@/components/TutorCard";
import { ReviewCard } from "@/components/ReviewCard";
import { StatBand } from "@/components/StatBand";
import { Reveal } from "@/components/Reveal";
import { MagneticButton } from "@/components/MagneticButton";
import { Button } from "@/components/Button";
import { Stars } from "@/components/Stars";
import { getSubjects, getTopTutors, getRecentReviews } from "@/lib/queries";

const howSteps = [
  {
    icon: "\u{1F50D}",
    title: "Search & Filter",
    si: "\u0d9c\u0dd4\u0dbb\u0dd4\u0dc0\u0dbb\u0dd4\u0db1\u0dca \u0dc3\u0ddc\u0dba\u0db1\u0dca\u0db1",
    body: "Browse verified tutors by subject, district, price and class mode \u2014 online or physical.",
  },
  {
    icon: "\u2b50",
    title: "Read Real Reviews",
    si: "\u0dc3\u0db8\u0dd3\u0d9a\u0dca\u0dc2\u0dab \u0d9a\u0dd2\u0dba\u0dc0\u0db1\u0dca\u0db1",
    body: "See honest ratings and reviews from real students and parents before you decide.",
  },
  {
    icon: "\u{1F91D}",
    title: "Connect & Learn",
    si: "\u0d89\u0d9c\u0dd9\u0db1 \u0d9c\u0db1\u0dca\u0db1",
    body: "Contact your chosen tutor directly and start your learning journey with confidence.",
  },
];

export default async function HomePage() {
  const [subjects, tutors, reviews] = await Promise.all([
    getSubjects(),
    getTopTutors(4),
    getRecentReviews(4),
  ]);

  return (
    <>
      <SiteHeader />
      <main className="pt-[72px]">
        {/* HERO */}
        <section className="relative overflow-hidden bg-surface">
          <div
            className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full opacity-30 blur-3xl"
            style={{ background: "var(--gold-lt)" }}
          />
          <div
            className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full opacity-20 blur-3xl"
            style={{ background: "var(--brown2)" }}
          />
          <div className="container-x relative grid items-center gap-12 py-16 md:grid-cols-2 md:py-24">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-medium text-brown shadow-xs">
                {"\u{1F1F1}\u{1F1F0}"} Sri Lanka&apos;s #1 Tuition Platform
              </span>
              <h1 className="mt-5 font-sinhala text-5xl font-black leading-tight text-brown md:text-6xl">
                {"\u0d86\u0dba\u0dd4\u0db6\u0ddd\u0dc0\u0db1\u0dca!"}
              </h1>
              <p className="display mt-2 text-4xl text-ink md:text-5xl">FIND YOUR PERFECT TUTOR</p>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-body">
                Discover, rate and review the best tuition teachers across Sri Lanka. Verified
                tutors, honest reviews, every subject and district.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <MagneticButton>
                  <Button href="/tutors" variant="fill">
                    {
                      "\u0d9c\u0dd4\u0dbb\u0dd4\u0dc0\u0dbb\u0dd4\u0db1\u0dca \u0dc3\u0ddc\u0dba\u0db1\u0dca\u0db1"
                    }
                  </Button>
                </MagneticButton>
                <MagneticButton>
                  <Button href="/register/tutor" variant="outline">
                    Tutor {"\u0dbd\u0dd9\u0dc3"} Register {"\u0d9a\u0dbb\u0db1\u0dca\u0db1"}
                  </Button>
                </MagneticButton>
              </div>
              <div className="mt-8 flex items-center gap-6">
                <div className="flex -space-x-2">
                  {[
                    "\u{1F468}\u{200D}\u{1F3EB}",
                    "\u{1F469}\u{200D}\u{1F3EB}",
                    "\u{1F468}\u{200D}\u{1F4BB}",
                    "\u{1F469}\u{200D}\u{1F52C}",
                  ].map((e, i) => (
                    <span
                      key={i}
                      className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-surface bg-white text-base shadow-xs"
                    >
                      {e}
                    </span>
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <Stars rating={5} />
                    <span className="text-sm font-semibold text-ink">4.8/5</span>
                  </div>
                  <p className="text-xs text-muted">from 89,000+ student reviews</p>
                </div>
              </div>
            </Reveal>

            {/* Floating tutor cards */}
            <Reveal delay={2} className="relative hidden h-[420px] md:block">
              <FloatingCard
                className="absolute left-0 top-4 animate-float"
                emoji={"\u{1F468}\u{200D}\u{1F3EB}"}
                name="Kasun Perera"
                subject="Combined Maths"
                rating={4.9}
              />
              <FloatingCard
                className="absolute right-2 top-32 animate-float [animation-delay:1s]"
                emoji={"\u{1F469}\u{200D}\u{1F3EB}"}
                name="Nimali Fernando"
                subject="English"
                rating={4.8}
              />
              <FloatingCard
                className="absolute bottom-4 left-10 animate-float [animation-delay:2s]"
                emoji={"\u{1F468}\u{200D}\u{1F4BB}"}
                name="Ruwan Jayasuriya"
                subject="ICT"
                rating={4.9}
              />
            </Reveal>
          </div>

          {/* Search bar */}
          <div className="container-x relative -mb-10 translate-y-1/2 pb-0">
            <Reveal>
              <SearchBar />
            </Reveal>
          </div>
        </section>

        {/* BROWSE BY SUBJECT */}
        <section className="bg-white py-28">
          <div className="container-x">
            <SectionHeading
              kicker={"\u0dc0\u0dd2\u0dc2\u0dba\u0dba\u0db1\u0dca"}
              title="Browse by Subject"
              subtitle="Find expert tutors in every subject, from O/L to A/L and beyond."
            />
            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
              {subjects.map((s, i) => (
                <Reveal key={s.id} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
                  <SubjectCard subject={s} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* TOP RATED TUTORS */}
        <section className="bg-surface py-24">
          <div className="container-x">
            <SectionHeading
              kicker={
                "\u0dc3\u0dd4\u0db4\u0dd2\u0dbb\u0dd2 \u0d9c\u0dd4\u0dbb\u0dd4\u0dc0\u0dbb\u0dd4"
              }
              title="Top-Rated Tutors"
              subtitle="Highly rated by students and parents across the country."
            />
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {tutors.map((t, i) => (
                <Reveal key={t.id} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
                  <TutorCard tutor={t} />
                </Reveal>
              ))}
            </div>
            <div className="mt-10 text-center">
              <Button href="/tutors" variant="stroke">
                View All Tutors
              </Button>
            </div>
          </div>
        </section>

        {/* HOW GUIDE WORKS */}
        <section id="how" className="bg-white py-24">
          <div className="container-x">
            <SectionHeading
              kicker="How It Works"
              title="How Guide Works"
              subtitle="Three simple steps to find your perfect tutor."
            />
            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
              {howSteps.map((step, i) => (
                <Reveal key={step.title} delay={((i % 3) + 1) as 1 | 2 | 3}>
                  <div className="flex flex-col items-center rounded-lg bg-surface p-8 text-center">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-3xl shadow-sm">
                      {step.icon}
                    </span>
                    <span className="display mt-4 text-2xl text-gold">0{i + 1}</span>
                    <h3 className="mt-1 text-xl font-semibold text-ink">{step.title}</h3>
                    <p className="font-sinhala text-sm text-muted">{step.si}</p>
                    <p className="mt-3 text-sm leading-relaxed text-body">{step.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* STATS BAND */}
        <StatBand />

        {/* RECENT REVIEWS */}
        <section className="bg-surface py-24">
          <div className="container-x">
            <SectionHeading
              kicker={"\u0dc3\u0db8\u0dd3\u0d9a\u0dca\u0dc2\u0dab"}
              title="Recent Reviews"
              subtitle="Real feedback from students and parents using Guide."
            />
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {reviews.map((r, i) => (
                <Reveal key={r.id} delay={((i % 4) + 1) as 1 | 2 | 3 | 4}>
                  <ReviewCard review={r} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-white py-24">
          <div className="container-x">
            <Reveal>
              <div
                className="relative overflow-hidden rounded-xl px-8 py-16 text-center text-white md:px-16"
                style={{ background: "linear-gradient(135deg, var(--brown2), var(--brown))" }}
              >
                <div
                  className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full opacity-20 blur-3xl"
                  style={{ background: "var(--gold)" }}
                />
                <h2 className="display relative text-4xl text-gold-lt md:text-5xl">
                  ARE YOU A TUTOR?
                </h2>
                <p className="relative mt-3 font-sinhala text-lg text-white/90">
                  {
                    "\u0d94\u0db6\u0dda \u0d9c\u0dd4\u0dbb\u0dd4\u0dc0\u0dbb\u0dba\u0db1\u0dca\u0daf?"
                  }
                </p>
                <p className="relative mx-auto mt-3 max-w-xl text-white/70">
                  List your profile for free and reach thousands of students looking for the perfect
                  tutor across Sri Lanka.
                </p>
                <div className="relative mt-8 flex flex-wrap justify-center gap-4">
                  <MagneticButton>
                    <Button href="/register/tutor" variant="fill">
                      List Your Profile Free
                    </Button>
                  </MagneticButton>
                  <Button
                    href="/about"
                    variant="stroke"
                    className="!bg-transparent !text-white !border-white/40"
                  >
                    Learn More
                  </Button>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

function SectionHeading({
  kicker,
  title,
  subtitle,
}: {
  kicker: string;
  title: string;
  subtitle: string;
}) {
  return (
    <Reveal className="mx-auto max-w-2xl text-center">
      <span className="font-sinhala text-sm font-semibold uppercase tracking-wide text-gold">
        {kicker}
      </span>
      <h2 className="display mt-2 text-4xl text-ink md:text-5xl">{title}</h2>
      <p className="mt-3 text-body">{subtitle}</p>
    </Reveal>
  );
}

function FloatingCard({
  className,
  emoji,
  name,
  subject,
  rating,
}: {
  className: string;
  emoji: string;
  name: string;
  subject: string;
  rating: number;
}) {
  return (
    <div className={`w-56 rounded-lg bg-white p-4 shadow-lg ${className}`}>
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-surface2 text-xl">
          {emoji}
        </span>
        <div>
          <p className="text-sm font-semibold text-ink">{name}</p>
          <p className="text-xs text-muted">{subject}</p>
        </div>
      </div>
      <div className="mt-3 flex items-center gap-1.5">
        <Stars rating={rating} />
        <span className="text-xs font-semibold text-ink">{rating}</span>
      </div>
    </div>
  );
}
