import { prisma } from "@/lib/prisma";
import { subjects as subjectSeed, tutors as tutorSeed, reviews as reviewSeed } from "@/lib/data";

export interface TutorView {
  id: string;
  name: string;
  slug: string;
  bio: string | null;
  district: string | null;
  location: string | null;
  modes: string[];
  pricePerHour: number | null;
  verified: boolean;
  avatarEmoji: string;
  bannerVariant: number;
  avgRating: number;
  reviewCount: number;
  subjects: { name: string; slug: string; icon: string }[];
}

export interface SubjectView {
  id: string;
  name: string;
  slug: string;
  icon: string;
  tutorCount: number;
}

export interface ReviewView {
  id: string;
  authorName: string;
  authorRole: string | null;
  rating: number;
  body: string;
  tutorName: string;
}

function hasDatabaseUrl(): boolean {
  return Boolean(process.env.DATABASE_URL);
}

// ----- Fallbacks built from seed data -----

function fallbackSubjects(): SubjectView[] {
  return subjectSeed.map((s, i) => ({
    id: `seed-subject-${i}`,
    name: s.name,
    slug: s.slug,
    icon: s.icon,
    tutorCount: s.tutorCount,
  }));
}

function fallbackTutors(): TutorView[] {
  return tutorSeed.map((t, i) => ({
    id: `seed-tutor-${i}`,
    name: t.name,
    slug: t.slug,
    bio: t.bio,
    district: t.district,
    location: t.location,
    modes: t.modes,
    pricePerHour: t.pricePerHour,
    verified: t.verified,
    avatarEmoji: t.avatarEmoji,
    bannerVariant: t.bannerVariant,
    avgRating: t.avgRating,
    reviewCount: t.reviewCount,
    subjects: t.subjectSlugs
      .map((slug) => subjectSeed.find((s) => s.slug === slug))
      .filter((s): s is (typeof subjectSeed)[number] => Boolean(s))
      .map((s) => ({ name: s.name, slug: s.slug, icon: s.icon })),
  }));
}

function fallbackReviews(): ReviewView[] {
  return reviewSeed.map((r, i) => {
    const tutor = tutorSeed.find((t) => t.slug === r.tutorSlug);
    return {
      id: `seed-review-${i}`,
      authorName: r.authorName,
      authorRole: r.authorRole,
      rating: r.rating,
      body: r.body,
      tutorName: tutor?.name ?? "",
    };
  });
}

// ----- Public queries (guarded; fall back to seed data) -----

export async function getSubjects(): Promise<SubjectView[]> {
  if (!hasDatabaseUrl()) return fallbackSubjects();
  try {
    const rows = await prisma.subject.findMany({ orderBy: { tutorCount: "desc" } });
    if (rows.length === 0) return fallbackSubjects();
    return rows.map((s) => ({
      id: s.id,
      name: s.name,
      slug: s.slug,
      icon: s.icon,
      tutorCount: s.tutorCount,
    }));
  } catch {
    return fallbackSubjects();
  }
}

export async function getTopTutors(limit = 4): Promise<TutorView[]> {
  if (!hasDatabaseUrl()) return fallbackTutors().slice(0, limit);
  try {
    const rows = await prisma.tutor.findMany({
      orderBy: { avgRating: "desc" },
      take: limit,
      include: { subjects: true },
    });
    if (rows.length === 0) return fallbackTutors().slice(0, limit);
    return rows.map((t) => ({
      id: t.id,
      name: t.name,
      slug: t.slug,
      bio: t.bio,
      district: t.district,
      location: t.location,
      modes: t.modes,
      pricePerHour: t.pricePerHour,
      verified: t.verified,
      avatarEmoji: t.avatarEmoji,
      bannerVariant: t.bannerVariant,
      avgRating: t.avgRating,
      reviewCount: t.reviewCount,
      subjects: t.subjects.map((s) => ({ name: s.name, slug: s.slug, icon: s.icon })),
    }));
  } catch {
    return fallbackTutors().slice(0, limit);
  }
}

export async function getRecentReviews(limit = 4): Promise<ReviewView[]> {
  if (!hasDatabaseUrl()) return fallbackReviews().slice(0, limit);
  try {
    const rows = await prisma.review.findMany({
      where: { status: "APPROVED" },
      orderBy: { createdAt: "desc" },
      take: limit,
      include: { tutor: true },
    });
    if (rows.length === 0) return fallbackReviews().slice(0, limit);
    return rows.map((r) => ({
      id: r.id,
      authorName: r.authorName,
      authorRole: r.authorRole,
      rating: r.rating,
      body: r.body,
      tutorName: r.tutor.name,
    }));
  } catch {
    return fallbackReviews().slice(0, limit);
  }
}
