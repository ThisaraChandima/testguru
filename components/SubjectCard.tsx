import Link from "next/link";
import type { SubjectView } from "@/lib/queries";

export function SubjectCard({ subject }: { subject: SubjectView }) {
  return (
    <Link
      href={`/subjects/${subject.slug}`}
      className="group flex flex-col items-center gap-2 rounded-md bg-white p-5 text-center shadow-xs transition-all duration-300 hover:-translate-y-1 hover:bg-surface hover:shadow-sm"
      style={{ transitionTimingFunction: "var(--ease-spring)" }}
    >
      <span className="text-3xl transition-transform duration-300 group-hover:scale-110">
        {subject.icon}
      </span>
      <span className="text-sm font-semibold text-ink">{subject.name}</span>
      <span className="text-xs text-muted">{subject.tutorCount.toLocaleString()} tutors</span>
    </Link>
  );
}
