import type { ReviewView } from "@/lib/queries";
import { Stars } from "./Stars";

export function ReviewCard({ review }: { review: ReviewView }) {
  return (
    <figure className="flex h-full flex-col rounded-lg bg-white p-6 shadow-sm">
      <Stars rating={review.rating} />
      <blockquote className="mt-3 flex-1 text-[15px] leading-relaxed text-body">
        &ldquo;{review.body}&rdquo;
      </blockquote>
      <figcaption className="mt-4 border-t border-line pt-4">
        <p className="text-sm font-semibold text-ink">{review.authorName}</p>
        <p className="text-xs text-muted">
          {review.authorRole}
          {review.tutorName ? ` \u00b7 on ${review.tutorName}` : ""}
        </p>
      </figcaption>
    </figure>
  );
}
