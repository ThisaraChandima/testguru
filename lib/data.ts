// Seed/fallback data sourced from the original landing page design reference.
// Used both by prisma/seed.ts and as a safe fallback when DB is unavailable.

export type ModeKey = "ONLINE" | "PHYSICAL" | "GROUP";

export interface SubjectSeed {
  name: string;
  nameSi: string;
  slug: string;
  icon: string;
  tutorCount: number;
}

export interface TutorSeed {
  name: string;
  slug: string;
  bio: string;
  district: string;
  location: string;
  modes: ModeKey[];
  pricePerHour: number;
  verified: boolean;
  avatarEmoji: string;
  bannerVariant: number;
  avgRating: number;
  reviewCount: number;
  subjectSlugs: string[];
}

export interface ReviewSeed {
  tutorSlug: string;
  authorName: string;
  authorRole: string;
  rating: number;
  body: string;
}

export const subjects: SubjectSeed[] = [
  {
    name: "Mathematics",
    nameSi: "\u0d9c\u0dab\u0dd2\u0dad\u0dba",
    slug: "mathematics",
    icon: "\u{1F4D0}",
    tutorCount: 2140,
  },
  {
    name: "Science",
    nameSi: "\u0dc0\u0dd2\u0daf\u0dca\u200d\u0dba\u0dcf\u0dc0",
    slug: "science",
    icon: "\u{1F52C}",
    tutorCount: 1890,
  },
  {
    name: "English",
    nameSi: "\u0d89\u0d82\u0d9c\u0dca\u200d\u0dbb\u0dd3\u0dc3\u0dd2",
    slug: "english",
    icon: "\u{1F1EC}\u{1F1E7}",
    tutorCount: 2310,
  },
  {
    name: "Sinhala",
    nameSi: "\u0dc3\u0dd2\u0d82\u0dc4\u0dbd",
    slug: "sinhala",
    icon: "\u{1F1F1}\u{1F1F0}",
    tutorCount: 1420,
  },
  {
    name: "ICT",
    nameSi: "\u0dad\u0ddc\u0dbb\u0dad\u0dd4\u0dbb\u0dd4 \u0dad\u0dcf\u0d9a\u0dca\u0dc2\u0dab",
    slug: "ict",
    icon: "\u{1F4BB}",
    tutorCount: 980,
  },
  {
    name: "Commerce",
    nameSi: "\u0dc0\u0dcf\u0dab\u0dd2\u0da2\u0dba",
    slug: "commerce",
    icon: "\u{1F4C8}",
    tutorCount: 760,
  },
  {
    name: "Biology",
    nameSi: "\u0da2\u0dd3\u0dc0 \u0dc0\u0dd2\u0daf\u0dca\u200d\u0dba\u0dcf\u0dc0",
    slug: "biology",
    icon: "\u{1F9EC}",
    tutorCount: 640,
  },
  {
    name: "Chemistry",
    nameSi: "\u0dbb\u0dc3\u0dcf\u0dba\u0db1 \u0dc0\u0dd2\u0daf\u0dca\u200d\u0dba\u0dcf\u0dc0",
    slug: "chemistry",
    icon: "\u{1F9EA}",
    tutorCount: 590,
  },
  {
    name: "Physics",
    nameSi: "\u0db7\u0ddc\u0dad\u0dd2\u0d9a \u0dc0\u0dd2\u0daf\u0dca\u200d\u0dba\u0dcf\u0dc0",
    slug: "physics",
    icon: "\u269b\ufe0f",
    tutorCount: 560,
  },
  {
    name: "Accounting",
    nameSi: "\u0d9c\u0dab\u0d9a\u0dcf\u0db0\u0dd2\u0d9a\u0dbb\u0dab\u0dba",
    slug: "accounting",
    icon: "\u{1F4B0}",
    tutorCount: 480,
  },
];

export const tutors: TutorSeed[] = [
  {
    name: "Kasun Perera",
    slug: "kasun-perera",
    bio: "A/L Combined Maths specialist with 12 years of experience guiding students to top results.",
    district: "Colombo",
    location: "Nugegoda, Colombo",
    modes: ["ONLINE", "PHYSICAL"],
    pricePerHour: 2500,
    verified: true,
    avatarEmoji: "\u{1F468}\u{200D}\u{1F3EB}",
    bannerVariant: 1,
    avgRating: 4.9,
    reviewCount: 312,
    subjectSlugs: ["mathematics", "physics"],
  },
  {
    name: "Nimali Fernando",
    slug: "nimali-fernando",
    bio: "English Language & Literature tutor. Cambridge & Edexcel exam expert, friendly and patient.",
    district: "Gampaha",
    location: "Negombo, Gampaha",
    modes: ["ONLINE", "GROUP"],
    pricePerHour: 2000,
    verified: true,
    avatarEmoji: "\u{1F469}\u{200D}\u{1F3EB}",
    bannerVariant: 2,
    avgRating: 4.8,
    reviewCount: 248,
    subjectSlugs: ["english"],
  },
  {
    name: "Ruwan Jayasuriya",
    slug: "ruwan-jayasuriya",
    bio: "ICT & Programming mentor. Helps O/L and A/L students master coding and theory with ease.",
    district: "Kandy",
    location: "Peradeniya, Kandy",
    modes: ["ONLINE", "PHYSICAL", "GROUP"],
    pricePerHour: 1800,
    verified: true,
    avatarEmoji: "\u{1F468}\u{200D}\u{1F4BB}",
    bannerVariant: 3,
    avgRating: 4.9,
    reviewCount: 195,
    subjectSlugs: ["ict"],
  },
  {
    name: "Dilani Wickramasinghe",
    slug: "dilani-wickramasinghe",
    bio: "Biology & Chemistry teacher for A/L Bio stream. Clear explanations and weekly revision papers.",
    district: "Galle",
    location: "Galle Town, Galle",
    modes: ["PHYSICAL", "GROUP"],
    pricePerHour: 2200,
    verified: false,
    avatarEmoji: "\u{1F469}\u{200D}\u{1F52C}",
    bannerVariant: 4,
    avgRating: 4.7,
    reviewCount: 167,
    subjectSlugs: ["biology", "chemistry"],
  },
];

export const reviews: ReviewSeed[] = [
  {
    tutorSlug: "kasun-perera",
    authorName: "Sahan M.",
    authorRole: "A/L Student",
    rating: 5,
    body: "Kasun sir made Combined Maths actually make sense. Went from a C to an A in 6 months!",
  },
  {
    tutorSlug: "nimali-fernando",
    authorName: "Tharushi P.",
    authorRole: "Parent",
    rating: 5,
    body: "My daughter loves Nimali miss's English classes. Her confidence has improved so much.",
  },
  {
    tutorSlug: "ruwan-jayasuriya",
    authorName: "Avishka R.",
    authorRole: "A/L Student",
    rating: 5,
    body: "Best ICT teacher I've had. Ruwan sir explains coding so clearly, even online classes feel personal.",
  },
  {
    tutorSlug: "dilani-wickramasinghe",
    authorName: "Hiruni S.",
    authorRole: "A/L Student",
    rating: 4,
    body: "Great Bio classes with lots of past paper practice. Highly recommend for A/L Bio stream.",
  },
];

export const stats = [
  {
    value: 12400,
    suffix: "+",
    label: "Verified Tutors",
    labelSi: "\u0d9c\u0dd4\u0dbb\u0dd4\u0dc0\u0dbb\u0dd4\u0db1\u0dca",
  },
  {
    value: 89000,
    suffix: "+",
    label: "Student Reviews",
    labelSi: "\u0dc3\u0db8\u0dd3\u0d9a\u0dca\u0dc2\u0dab",
  },
  {
    value: 25,
    suffix: "",
    label: "Districts Covered",
    labelSi: "\u0daf\u0dd2\u0dc3\u0dca\u0dad\u0dca\u200d\u0dbb\u0dd2\u0d9a\u0dca\u0d9a",
  },
  {
    value: 4.8,
    suffix: "",
    label: "Average Rating",
    labelSi: "\u0dc3\u0dcf\u0db8\u0dcf\u0db1\u0dca\u200d\u0dba",
  },
];
