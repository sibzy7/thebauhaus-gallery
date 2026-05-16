import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Current and upcoming exhibitions at The Bauhaus Gallery — contemporary art in a modernist tradition.",
};

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#111] text-[#fafafa]">
        <div className="pointer-events-none absolute inset-0 opacity-40">
          <div className="absolute -left-20 top-20 h-64 w-64 rounded-full bg-[#E3242B]" />
          <div className="absolute bottom-0 right-0 h-96 w-96 bg-[#1F48B4]" />
          <div className="absolute right-1/4 top-1/3 h-32 w-32 rotate-12 bg-[#F5CD30]" />
        </div>
        <div className="relative mx-auto max-w-6xl px-6 py-24 md:px-8 md:py-32">
          <p className="font-display text-xs font-black uppercase tracking-[0.4em] text-[#F5CD30]">
            Now showing
          </p>
          <h1 className="font-display mt-4 max-w-4xl text-5xl font-black uppercase leading-[0.95] tracking-tight md:text-7xl">
            Malaysian art,
            <span className="text-[#E3242B]"> modernist spirit</span>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-stone-300">
            Home to the largest permanent collection of works by Syed Thajudeen
            — and a platform for established Malaysian contemporary artists.
            Petaling Jaya, Malaysia.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/exhibitions"
              className="inline-flex items-center justify-center bg-[#F5CD30] px-8 py-3 text-sm font-bold uppercase tracking-wider text-[#111] transition hover:bg-[#e6c02e]"
            >
              Exhibitions
            </Link>
            <Link
              href="/visit"
              className="inline-flex items-center justify-center border-2 border-[#fafafa] px-8 py-3 text-sm font-bold uppercase tracking-wider text-[#fafafa] transition hover:bg-[#fafafa] hover:text-[#111]"
            >
              Plan your visit
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-0 px-0 md:grid-cols-3">
        <div className="border-b border-[#111] bg-[#E3242B] p-10 text-[#fafafa] md:border-b-0 md:border-r">
          <h2 className="font-display text-2xl font-black uppercase tracking-wide">
            Exhibitions
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-red-100">
            Rotating solo and group shows. Archive past seasons on the
            exhibitions page.
          </p>
          <Link
            href="/exhibitions"
            className="mt-6 inline-block text-sm font-bold uppercase tracking-wider underline-offset-4 hover:underline"
          >
            View all →
          </Link>
        </div>
        <div className="border-b border-[#111] bg-[#F5CD30] p-10 text-[#111] md:border-b-0 md:border-r">
          <h2 className="font-display text-2xl font-black uppercase tracking-wide">
            Artists
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-yellow-900/80">
            Represented and guest artists — bios, works, and news.
          </p>
          <Link
            href="/artists"
            className="mt-6 inline-block text-sm font-bold uppercase tracking-wider underline-offset-4 hover:underline"
          >
            Directory →
          </Link>
        </div>
        <div className="bg-[#1F48B4] p-10 text-[#fafafa]">
          <h2 className="font-display text-2xl font-black uppercase tracking-wide">
            Visit
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-blue-100">
            Address, hours, accessibility, and parking — keep this block
            scannable.
          </p>
          <Link
            href="/visit"
            className="mt-6 inline-block text-sm font-bold uppercase tracking-wider underline-offset-4 hover:underline"
          >
            Info →
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 md:px-8">
        <h2 className="font-display text-3xl font-black uppercase tracking-tight text-[#111] md:text-4xl">
          Past exhibitions
        </h2>
        <ul className="mt-10 space-y-8 border-t-2 border-[#111] pt-10">
          {[
            {
              date: "2021",
              title: "Roses of Malaysia",
              note: "The expanded universe of the Kebaya series — Syed Thajudeen",
            },
            {
              date: "2021",
              title: "Introspection",
              note: "New paintings by Syed Thajudeen",
            },
            {
              date: "2020",
              title: "In between the Lines",
              note: "Online exhibition — Syed Thajudeen",
            },
          ].map((ev) => (
            <li
              key={ev.title}
              className="flex flex-col gap-2 border-b border-stone-300 pb-8 md:flex-row md:items-baseline md:gap-12"
            >
              <span className="font-display w-32 shrink-0 font-black uppercase text-[#E3242B]">
                {ev.date}
              </span>
              <div>
                <p className="font-display text-xl font-bold uppercase text-[#111]">
                  {ev.title}
                </p>
                <p className="mt-1 text-stone-600">{ev.note}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
