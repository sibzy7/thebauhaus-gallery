import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Exhibitions",
  description:
    "Current, upcoming, and past exhibitions at The Bauhaus Gallery.",
};

const shows = [
  {
    status: "Past",
    title: "Roses of Malaysia",
    dates: "2021",
    artist: "Syed Thajudeen",
    blurb:
      "The expanded universe of the Kebaya series — new paintings extending Thajudeen's iconic exploration of women in traditional dress, rendered in his signature luminous palette. Presented as an online and hybrid exhibition.",
    link: null,
  },
  {
    status: "Past",
    title: "Introspection",
    dates: "2021",
    artist: "Syed Thajudeen",
    blurb:
      "A contemplative body of new paintings by Syed Thajudeen, presented during a period of global reflection. Works from the Spiritual and Love series anchored the show.",
    link: null,
  },
  {
    status: "Past",
    title: "In between the Lines",
    dates: "2020",
    artist: "Syed Thajudeen",
    blurb:
      "The gallery's landmark online exhibition — one of Malaysia's first major digital art presentations. Figurative paintings exploring the space between form and emotion.",
    link: {
      label: "View archive",
      href: "https://artspaces.kunstmatrix.com/en/exhibition/2003978/in-between-the-lines",
    },
  },
  {
    status: "Past",
    title: "Syed Thajudeen Retrospective",
    dates: "2015",
    artist: "Syed Thajudeen",
    blurb:
      "A landmark retrospective presented in collaboration with Penang State Museum & Art Gallery — forty years of figurative painting, from debut works to monumental Malacca Sultanate canvases.",
    link: null,
  },
];

export default function ExhibitionsPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 pb-24 pt-16 md:px-8 md:pt-20">
      <p className="font-display text-xs font-black uppercase tracking-[0.35em] text-[#E3242B]">
        Exhibitions
      </p>
      <h1 className="font-display mt-3 text-4xl font-black uppercase tracking-tight text-[#111] md:text-5xl">
        On view & archive
      </h1>
      <div className="mt-16 space-y-12">
        {shows.map((s) => (
          <article
            key={s.title}
            className="grid gap-8 border-t-2 border-[#111] pt-10 md:grid-cols-[1fr_2fr]"
          >
            <div>
              <span className="inline-block bg-[#111] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#F5CD30]">
                {s.status}
              </span>
              <h2 className="font-display mt-4 text-2xl font-black uppercase text-[#111] md:text-3xl">
                {s.title}
              </h2>
              <p className="mt-2 font-medium text-stone-600">{s.dates}</p>
              <p className="mt-1 text-sm text-stone-500">{s.artist}</p>
            </div>
            <div>
              <p className="leading-relaxed text-stone-700">{s.blurb}</p>
              {s.link ? (
                <a
                  href={s.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-block text-sm font-bold uppercase tracking-wider text-[#1F48B4] hover:underline"
                >
                  {s.link.label} →
                </a>
              ) : (
                <Link
                  href="/contact"
                  className="mt-6 inline-block text-sm font-bold uppercase tracking-wider text-[#1F48B4] hover:underline"
                >
                  Inquire →
                </Link>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
