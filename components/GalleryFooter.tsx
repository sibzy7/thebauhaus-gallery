import Link from "next/link";
import { siteName } from "@/lib/site";

export function GalleryFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-auto border-t-4 border-[#111] bg-[#111] text-[#fafafa]">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-3 md:px-8">
        <div>
          <p className="font-black uppercase tracking-wide">{siteName}</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-stone-400">
            Promoting Malaysian contemporary art — home to the largest permanent
            collection of Syed Thajudeen. Petaling Jaya, Malaysia.
          </p>
        </div>
        <div className="text-sm">
          <p className="font-bold uppercase tracking-wider text-[#F5CD30]">
            Visit
          </p>
          <p className="mt-2 text-stone-300">No. 14, Jalan 3/64</p>
          <p className="text-stone-400">Petaling Jaya, Selangor, Malaysia</p>
          <p className="mt-3 text-stone-300">Tue–Sat 11–6 · Sun 12–5</p>
          <p className="text-stone-400">Closed Mondays</p>
        </div>
        <div className="text-sm">
          <Link
            href="/contact"
            className="font-bold uppercase tracking-wider text-[#F5CD30] hover:underline"
          >
            Contact →
          </Link>
          <p className="mt-2 text-stone-300">info@thebauhausgallery.com</p>
          <p className="text-stone-400">+60 19-381 7786</p>
        </div>
      </div>
      <div className="border-t border-stone-800 py-6 text-center text-xs text-stone-500">
        © {year} {siteName}
      </div>
    </footer>
  );
}
