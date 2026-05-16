import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Visit",
  description:
    "Location, hours, and visitor information for The Bauhaus Gallery.",
};

export default function VisitPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 pb-24 pt-16 md:px-8 md:pt-20">
      <p className="font-display text-xs font-black uppercase tracking-[0.35em] text-[#F5CD30]">
        Visit
      </p>
      <h1 className="font-display mt-3 text-4xl font-black uppercase tracking-tight text-[#111] md:text-5xl">
        Location & hours
      </h1>
      <div className="mt-12 grid gap-12 lg:grid-cols-2">
        <div className="space-y-8">
          <section>
            <h2 className="font-display text-sm font-black uppercase tracking-wider text-[#111]">
              Address
            </h2>
            <p className="mt-3 text-lg leading-relaxed text-stone-700">
              No. 14, Jalan 3/64
              <br />
              Petaling Jaya, Selangor
              <br />
              Malaysia
            </p>
          </section>
          <section>
            <h2 className="font-display text-sm font-black uppercase tracking-wider text-[#111]">
              Hours
            </h2>
            <ul className="mt-3 space-y-2 text-stone-700">
              <li>Tuesday – Saturday · 11am – 6pm</li>
              <li>Sunday · 12pm – 5pm</li>
              <li className="text-stone-500">Monday · Closed</li>
            </ul>
          </section>
          <section>
            <h2 className="font-display text-sm font-black uppercase tracking-wider text-[#111]">
              Contact
            </h2>
            <ul className="mt-3 space-y-2 text-stone-700">
              <li>
                <a href="tel:+60193817786" className="hover:underline">
                  +60 19-381 7786
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@thebauhausgallery.com"
                  className="hover:underline"
                >
                  info@thebauhausgallery.com
                </a>
              </li>
            </ul>
          </section>
        </div>
        <div className="overflow-hidden border-4 border-[#111]">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3983.9!2d101.6!3d3.1!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMy4xLCAxMDEuNg!5e0!3m2!1sen!2smy!4v1"
            width="100%"
            height="360"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="The Bauhaus Gallery location — No. 14, Jalan 3/64, Petaling Jaya"
          />
        </div>
      </div>
    </div>
  );
}
