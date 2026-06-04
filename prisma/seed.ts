import { PrismaClient } from "@prisma/client";
import { hashPassword } from "../lib/password";
import { subjects, tutors, reviews } from "../lib/data";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // Admin user
  const adminHash = await hashPassword("Admin@123");
  await prisma.user.upsert({
    where: { email: "admin@guide.lk" },
    update: {},
    create: {
      email: "admin@guide.lk",
      name: "Guide Admin",
      passwordHash: adminHash,
      role: "ADMIN",
    },
  });
  console.log("  - admin user: admin@guide.lk");

  // Subjects
  const subjectMap = new Map<string, string>();
  for (const s of subjects) {
    const created = await prisma.subject.upsert({
      where: { slug: s.slug },
      update: { name: s.name, icon: s.icon, tutorCount: s.tutorCount },
      create: {
        name: s.name,
        slug: s.slug,
        icon: s.icon,
        tutorCount: s.tutorCount,
      },
    });
    subjectMap.set(s.slug, created.id);
  }
  console.log(`  - ${subjects.length} subjects`);

  // Tutors
  const tutorMap = new Map<string, string>();
  for (const t of tutors) {
    const created = await prisma.tutor.upsert({
      where: { slug: t.slug },
      update: {},
      create: {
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
        subjects: {
          connect: t.subjectSlugs.map((slug) => ({ slug })),
        },
      },
    });
    tutorMap.set(t.slug, created.id);
  }
  console.log(`  - ${tutors.length} tutors`);

  // Reviews (approved sample reviews)
  for (const r of reviews) {
    const tutorId = tutorMap.get(r.tutorSlug);
    if (!tutorId) continue;
    const exists = await prisma.review.findFirst({
      where: { tutorId, authorName: r.authorName, body: r.body },
    });
    if (exists) continue;
    await prisma.review.create({
      data: {
        tutorId,
        authorName: r.authorName,
        authorRole: r.authorRole,
        rating: r.rating,
        body: r.body,
        status: "APPROVED",
      },
    });
  }
  console.log(`  - ${reviews.length} reviews`);

  console.log("Seed complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
