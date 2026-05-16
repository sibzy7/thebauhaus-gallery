import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact The Bauhaus Gallery — press, acquisitions, and general inquiries.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 pb-24 pt-16 md:px-8 md:pt-20">
      <p className="font-display text-xs font-black uppercase tracking-[0.35em] text-[#E3242B]">
        Contact
      </p>
      <h1 className="font-display mt-3 text-4xl font-black uppercase tracking-tight text-[#111] md:text-5xl">
        Get in touch
      </h1>
      <p className="mt-6 text-lg text-stone-600">
        General and press inquiries. Add a form or mailto links as you prefer.
      </p>
      <dl className="mt-12 space-y-8 border-t-2 border-[#111] pt-12">
        <div>
          <dt className="font-display text-xs font-black uppercase tracking-wider text-stone-500">
            Email
          </dt>
          <dd className="mt-2 text-lg">
            <a
              href="mailto:info@thebauhausgallery.com"
              className="font-medium text-[#1F48B4] hover:underline"
            >
              info@thebauhausgallery.com
            </a>
          </dd>
        </div>
        <div>
          <dt className="font-display text-xs font-black uppercase tracking-wider text-stone-500">
            Press
          </dt>
          <dd className="mt-2 text-lg">
            <a
              href="mailto:press@thebauhausgallery.com"
              className="font-medium text-[#1F48B4] hover:underline"
            >
              press@thebauhausgallery.com
            </a>
          </dd>
        </div>
      </dl>
    </div>
  );
}
