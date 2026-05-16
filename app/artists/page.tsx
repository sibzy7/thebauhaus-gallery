import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Artists",
  description:
    "Artists represented at The Bauhaus Gallery — Syed Thajudeen, Stephen Menon, and Malaysian contemporary art.",
};

const artists = [
  {
    name: "Syed Thajudeen",
    born: "b. 1943, Alagankulam, India",
    medium: "Painting — Oil on canvas",
    bio: "One of Malaysia's most celebrated figurative painters. Over five decades, Thajudeen has forged a singular language blending Bauhaus methodology, Ajanta cave traditions, and Malay culture. The gallery holds the largest permanent collection of his work, from intimate Kebaya miniatures to mural-sized Malacca Sultanate masterpieces.",
    notable: "Kebaya Series · Malacca Sultanate Series · Merdeka Series",
    collections: "National Art Gallery Malaysia · Singapore Art Museum · Olympic Museum Beijing · Galeri PETRONAS",
  },
  {
    name: "Stephen Menon",
    born: "b. 1972, Kuantan, Pahang",
    medium: "Painting — Figurative & Portraiture",
    bio: "Born in Kuantan and trained at Kuala Lumpur College of Art (Diploma in Graphic Design, 1993), Stephen Menon studied under Amron Omar, one of Malaysia's leading figurative artists. He combines portraiture with spiritual self-exploration, creating deeply personal self-portraits as well as iconic portraits of Malaysian cultural figures.",
    notable: "Tunku Series · P. Ramlee Series · Mao Series",
    collections: "Winner, 2006 Major Award — Galeri Shah Alam Open Show · Finalist, Young Contemporary Art Award, National Art Gallery (2006, 2007)",
  },
];

export default function ArtistsPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 pb-24 pt-16 md:px-8 md:pt-20">
      <p className="font-display text-xs font-black uppercase tracking-[0.35em] text-[#1F48B4]">
        Artists
      </p>
      <h1 className="font-display mt-3 text-4xl font-black uppercase tracking-tight text-[#111] md:text-5xl">
        Our artists
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-stone-600">
        The Bauhaus Gallery represents established Malaysian contemporary artists
        whose work engages with figuration, cultural identity, and the
        modernist tradition.
      </p>
      <ul className="mt-14 space-y-0">
        {artists.map((a) => (
          <li
            key={a.name}
            className="grid gap-8 border-t-2 border-[#111] py-12 md:grid-cols-[280px_1fr]"
          >
            <div>
              <div className="aspect-[3/4] bg-gradient-to-br from-stone-100 to-stone-300" />
            </div>
            <div>
              <h2 className="font-display text-3xl font-black uppercase text-[#111] md:text-4xl">
                {a.name}
              </h2>
              <p className="mt-1 text-sm font-medium text-stone-500">{a.born}</p>
              <p className="mt-1 text-sm font-bold uppercase tracking-wider text-[#E3242B]">
                {a.medium}
              </p>
              <p className="mt-5 max-w-xl leading-relaxed text-stone-700">{a.bio}</p>
              <div className="mt-6 space-y-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-stone-500">
                    Notable series
                  </p>
                  <p className="mt-1 text-sm text-stone-700">{a.notable}</p>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-stone-500">
                    Recognition
                  </p>
                  <p className="mt-1 text-sm text-stone-700">{a.collections}</p>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
