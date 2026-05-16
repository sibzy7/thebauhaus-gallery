import Link from "next/link";

const nav = [
  { href: "/", label: "Home" },
  { href: "/exhibitions", label: "Exhibitions" },
  { href: "/artists", label: "Artists" },
  { href: "/visit", label: "Visit" },
  { href: "/contact", label: "Contact" },
];

export function GalleryHeader() {
  return (
    <header className="border-b-4 border-[#111] bg-[#fafafa]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-6 md:flex-row md:items-end md:justify-between md:px-8">
        <Link href="/" className="group">
          <span className="block font-black uppercase leading-none tracking-tight text-[#111] md:text-lg">
            The Bauhaus
          </span>
          <span className="mt-1 block font-black uppercase tracking-[0.35em] text-[#E3242B] md:text-sm">
            Gallery
          </span>
        </Link>
        <nav className="flex flex-wrap gap-x-8 gap-y-3 text-xs font-bold uppercase tracking-[0.15em] text-[#111]">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="border-b-2 border-transparent pb-0.5 transition hover:border-[#1F48B4]"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
