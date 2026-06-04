import Link from "next/link";
import type { TutorView } from "@/lib/queries";
import { Stars } from "./Stars";

const bannerGradients: Record<number, string> = {
  1: "linear-gradient(135deg, #e09010, #c97a08)",
  2: "linear-gradient(135deg, #5a1a10, #3d0f08)",
  3: "linear-gradient(135deg, #c91200, #8a0c00)",
  4: "linear-gradient(135deg, #f5c050, #e09010)",
};

const modeLabels: Record<string, string> = {
  ONLINE: "Online",
  PHYSICAL: "Physical",
  GROUP: "Group",
};

export function TutorCard({ tutor }: { tutor: TutorView }) {
  const banner = bannerGradients[tutor.bannerVariant] ?? bannerGradients[1];

  return (
    <Link
      href={`/tutors/${tutor.slug}`}
      className="group flex flex-col overflow-hidden rounded-lg bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
      style={{ transitionTimingFunction: "var(--ease-spring)" }}
    >
      <div className="relative h-24" style={{ background: banner }}>
        <div className="absolute -bottom-7 left-5 flex h-14 w-14 items-center justify-center rounded-full border-4 border-white bg-surface2 text-2xl shadow-sm">
          {tutor.avatarEmoji}
        </div>
        {tutor.verified && (
          <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-brown backdrop-blur">
            {"\u2713"} Verified
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5 pt-9">
        <h3 className="text-lg font-semibold text-ink">{tutor.name}</h3>
        <p className="mt-0.5 text-sm text-muted">{tutor.location ?? tutor.district}</p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {tutor.subjects.slice(0, 3).map((s) => (
            <span
              key={s.slug}
              className="rounded-full bg-surface2 px-2.5 py-1 text-xs font-medium text-body"
            >
              {s.icon} {s.name}
            </span>
          ))}
        </div>

        <p className="mt-3 line-clamp-2 flex-1 text-sm leading-relaxed text-body">{tutor.bio}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {tutor.modes.map((m) => (
            <span
              key={m}
              className="rounded-full border border-line px-2.5 py-0.5 text-[11px] font-medium text-muted"
            >
              {modeLabels[m] ?? m}
            </span>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-line pt-4">
          <div className="flex items-center gap-2">
            <Stars rating={tutor.avgRating} />
            <span className="text-sm font-semibold text-ink">{tutor.avgRating.toFixed(1)}</span>
            <span className="text-xs text-muted">({tutor.reviewCount})</span>
          </div>
          {tutor.pricePerHour != null && (
            <span className="text-sm font-semibold text-brown">
              Rs. {tutor.pricePerHour.toLocaleString()}
              <span className="text-xs font-normal text-muted">/hr</span>
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
