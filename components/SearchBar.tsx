"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const subjectOptions = [
  "Mathematics",
  "Science",
  "English",
  "Sinhala",
  "ICT",
  "Commerce",
  "Biology",
  "Chemistry",
  "Physics",
  "Accounting",
];

const districtOptions = [
  "Colombo",
  "Gampaha",
  "Kandy",
  "Galle",
  "Kurunegala",
  "Jaffna",
  "Matara",
  "Kalutara",
];

export function SearchBar() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [subject, setSubject] = useState("");
  const [district, setDistrict] = useState("");

  const onSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (subject) params.set("subject", subject);
    if (district) params.set("district", district);
    router.push(`/tutors${params.toString() ? `?${params.toString()}` : ""}`);
  };

  return (
    <form
      onSubmit={onSearch}
      className="flex w-full flex-col gap-3 rounded-lg bg-white p-3 shadow-md md:flex-row md:items-center"
    >
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search tutor or keyword..."
        className="flex-1 rounded-sm bg-surface px-4 py-3 text-sm text-ink outline-none placeholder:text-muted focus:ring-2 focus:ring-gold/40"
      />
      <select
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
        className="rounded-sm bg-surface px-4 py-3 text-sm text-ink outline-none focus:ring-2 focus:ring-gold/40"
      >
        <option value="">All Subjects</option>
        {subjectOptions.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>
      <select
        value={district}
        onChange={(e) => setDistrict(e.target.value)}
        className="rounded-sm bg-surface px-4 py-3 text-sm text-ink outline-none focus:ring-2 focus:ring-gold/40"
      >
        <option value="">All Districts</option>
        {districtOptions.map((d) => (
          <option key={d} value={d}>
            {d}
          </option>
        ))}
      </select>
      <button type="submit" className="btn-fill !py-3">
        Search
      </button>
    </form>
  );
}
