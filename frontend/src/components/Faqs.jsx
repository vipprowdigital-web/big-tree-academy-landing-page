"use client";

import { useRef } from "react";
import { PiCaretDownBold } from "react-icons/pi";
import { faqs } from "@/seeds/faqs";
import { useReveal } from "@/utils/motion";

export default function Faqs() {
  const root = useRef(null);
  useReveal(root);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  return (
    <section ref={root} id="faqs" className="section bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="frame flex flex-col gap-10">
        <div data-reveal className="flex flex-col gap-3 max-w-2xl">
          <h2 className="h2">Frequently Asked Questions</h2>
          <p className="lead">
            Answers to common questions about beauty, makeup and cosmetology
            courses at The Big Tree Beauty Academy in Dehradun.
          </p>
        </div>

        <div data-reveal className="flex flex-col gap-3 max-w-3xl">
          {faqs.map(({ q, a }) => (
            <details
              key={q}
              className="group rounded-xl bg-surface p-5 open:shadow-sm"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold leading-snug [&::-webkit-details-marker]:hidden">
                {q}
                <PiCaretDownBold
                  aria-hidden="true"
                  className="size-4 shrink-0 transition-transform group-open:rotate-180"
                />
              </summary>
              <p className="mt-3 leading-relaxed text-primary/80">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
