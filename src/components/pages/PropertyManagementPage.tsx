"use client";

import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { useLanguage } from "@/components/LanguageProvider";
import { pmCopy } from "@/content/propertyManagement";
import { site } from "@/content/site";

export function PropertyManagementPage() {
  const { locale } = useLanguage();
  const c = pmCopy[locale];

  return (
    <div className="pb-20">
      <section className="bg-navy px-4 pt-10 pb-12 text-white sm:px-6 sm:pt-12 sm:pb-14">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            {c.eyebrow}
          </p>
          <h1 className="mt-3 max-w-4xl font-serif text-4xl leading-tight sm:text-6xl">
            {c.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-white/80">
            {c.subtitle}
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {c.quickFacts.map((fact) => (
              <li
                key={fact}
                className="rounded-full border border-white/25 px-4 py-1.5 text-sm text-white/90"
              >
                {fact}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#owner-form"
              className="inline-flex rounded-full bg-gold px-6 py-3 text-sm font-semibold text-navy"
            >
              {c.ctaPrimary}
            </a>
            <a
              href={site.rentalsPhone.href}
              className="inline-flex rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white"
            >
              {c.ctaCall} {site.rentalsPhone.display}
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="font-serif text-4xl text-navy">{c.includedTitle}</h2>
        <p className="mt-3 max-w-2xl text-ink-muted">{c.includedBody}</p>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {c.included.map((item, index) => (
            <div key={item.title} className="rounded-3xl bg-white p-6 ring-1 ring-navy/10">
              <p className="font-serif text-3xl text-gold">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-3 font-serif text-2xl text-navy">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-ink-muted">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white/60 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-serif text-4xl text-navy">{c.pricingTitle}</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {c.pricing.map((item) => (
              <div key={item.title} className="rounded-3xl bg-navy p-6 text-white">
                <h3 className="font-serif text-2xl text-gold">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/80">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="mx-auto max-w-4xl scroll-mt-28 px-4 py-16 sm:px-6">
        <h2 className="font-serif text-4xl text-navy">{c.faqTitle}</h2>
        <p className="mt-3 text-ink-muted">{c.faqBody}</p>
        <div className="mt-8 divide-y divide-navy/10 rounded-3xl bg-white ring-1 ring-navy/10">
          {c.faqs.map((faq) => (
            <details key={faq.q} className="group p-5 sm:p-6">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-serif text-xl text-navy">
                <span>{faq.q}</span>
                <span
                  aria-hidden
                  className="mt-1 shrink-0 text-gold transition group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 leading-7 text-ink-muted">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section
        id="owner-form"
        className="mx-auto grid max-w-6xl scroll-mt-28 gap-10 px-4 pb-16 sm:px-6 lg:grid-cols-2"
      >
        <div>
          <h2 className="font-serif text-4xl text-navy">{c.formTitle}</h2>
          <p className="mt-3 text-ink-muted">{c.formBody}</p>
          <p className="mt-6 font-serif text-4xl text-navy">Maria Cranford</p>
          <p className="mt-1 text-sm font-semibold uppercase tracking-[0.15em] text-gold-dark sm:text-base">
            {c.role}
          </p>
          <a href={site.rentalsPhone.href} className="mt-2 inline-block font-serif text-3xl text-navy">
            {site.rentalsPhone.display}
          </a>
          <p className="mt-6">
            <Link href="/rentals" className="text-sm font-semibold text-navy underline">
              {c.rentalsLink}
            </Link>
          </p>
        </div>
        <ContactForm defaultInterest="landlord" />
      </section>
    </div>
  );
}
