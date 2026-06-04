import Link from "next/link";

const columns = [
  {
    title: "Explore",
    links: [
      { label: "Find Tutors", href: "/tutors" },
      { label: "Subjects", href: "/subjects" },
      { label: "Top Rated", href: "/tutors?sort=rating" },
      { label: "Online Classes", href: "/tutors?mode=online" },
    ],
  },
  {
    title: "Community",
    links: [
      { label: "Write a Review", href: "/review" },
      { label: "Become a Tutor", href: "/register/tutor" },
      { label: "Blog", href: "/blog" },
      { label: "Success Stories", href: "/blog" },
    ],
  },
  {
    title: "Info",
    links: [
      { label: "About Guide", href: "/about" },
      { label: "How It Works", href: "/#how" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="bg-ink text-white">
      <div className="container-x grid grid-cols-1 gap-12 py-16 sm:grid-cols-2 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5">
            <span
              className="display flex h-9 items-center rounded-full px-4 text-xl text-white"
              style={{ background: "linear-gradient(135deg, var(--gold), #c97a08)" }}
            >
              GUIDE
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
            Sri Lanka&apos;s trusted platform to find, rate and review tuition teachers across every
            district.
          </p>
          <p className="mt-4 font-sinhala text-sm text-gold-lt">
            {
              "\u0dc1\u0dca\u200d\u0dbb\u0dd3 \u0dbd\u0d82\u0d9a\u0dcf\u0dc0\u0dda \u0dc4\u0ddc\u0db3\u0db8 \u0d9c\u0dd4\u0dbb\u0dd4\u0dc0\u0dbb\u0dd4\u0db1\u0dca \u0dc3\u0ddc\u0dba\u0dcf\u0d9c\u0db1\u0dca\u0db1"
            }
          </p>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <h4 className="display text-lg tracking-wider text-gold-lt">{col.title}</h4>
            <ul className="mt-4 space-y-3">
              {col.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 transition-colors hover:text-gold-lt"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-sm text-white/50 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} Guide.lk {"\u2014"} All rights reserved.
          </p>
          <p>Made with care in Sri Lanka {"\u{1F1F1}\u{1F1F0}"}</p>
        </div>
      </div>
    </footer>
  );
}
