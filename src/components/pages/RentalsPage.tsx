"use client";

import { ContactForm } from "@/components/ContactForm";
import { ListingCard } from "@/components/ListingCard";
import { MaintenanceForm } from "@/components/MaintenanceForm";
import { useLanguage } from "@/components/LanguageProvider";
import { site } from "@/content/site";
import { useListings } from "@/lib/useListings";

export function RentalsPage() {
  const { t, locale } = useLanguage();
  const listings = useListings();
  const rentals = listings.filter((listing) => listing.status === "rental");
  const rented = listings.filter((listing) => listing.status === "rented");

  return (
    <div className="pb-20">
      <section className="bg-navy px-4 pt-10 pb-12 text-white sm:px-6 sm:pt-12 sm:pb-14">
        <div className="mx-auto max-w-6xl">
          <h1 className="max-w-4xl font-serif text-4xl leading-tight sm:text-6xl">
            {t.rentals.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-white/80">
            {t.rentals.subtitle}
          </p>
          <h2 className="mt-8 max-w-3xl font-serif text-4xl leading-tight sm:mt-10 sm:text-5xl">
            {t.rentals.landlordTitle}
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-white/80">
            {t.rentals.landlordBody}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#owner-form"
              className="inline-flex rounded-full bg-gold px-6 py-3 text-sm font-semibold text-navy"
            >
              {t.rentals.landlordCta}
            </a>
            <a
              href="/property-management"
              className="inline-flex rounded-full border border-gold px-6 py-3 text-sm font-semibold text-gold"
            >
              {locale === "es" ? "Precios y preguntas" : "Pricing & FAQ"}
            </a>
            <a
              href={site.rentalsPhone.href}
              className="inline-flex rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white"
            >
              {locale === "es" ? "Llame a Maria" : "Call Maria"} {site.rentalsPhone.display}
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="font-serif text-4xl text-navy">
          {t.rentals.landlordStepsTitle}
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {t.rentals.landlordSteps.map((step, index) => (
            <div
              key={step.title}
              className="rounded-3xl bg-white p-6 ring-1 ring-navy/10"
            >
              <p className="font-serif text-3xl text-gold">0{index + 1}</p>
              <h3 className="mt-3 font-serif text-2xl text-navy">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-ink-muted">{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="owner-form"
        className="mx-auto grid max-w-6xl scroll-mt-28 gap-10 px-4 pb-16 sm:px-6 lg:grid-cols-2"
      >
        <div>
          <h2 className="font-serif text-4xl text-navy">
            {t.rentals.ownerFormTitle}
          </h2>
          <p className="mt-3 text-ink-muted">{t.rentals.ownerFormBody}</p>
          <p className="mt-6 font-serif text-4xl text-navy">Maria Cranford</p>
          <p className="mt-1 text-sm font-semibold uppercase tracking-[0.15em] text-gold-dark sm:text-base">
            {locale === "es" ? "Bróker y Administradora de Propiedades" : "Broker & Property Manager"}
          </p>
          <a
            href={site.rentalsPhone.href}
            className="mt-2 inline-block font-serif text-3xl text-navy"
          >
            {site.rentalsPhone.display}
          </a>
        </div>
        <ContactForm defaultInterest="landlord" />
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h2 className="font-serif text-4xl text-navy">
              {t.rentals.availableTitle}
            </h2>
            <p className="mt-3 leading-7 text-ink-muted">
              {t.rentals.availableBody}
            </p>
          </div>
        </div>
        {rentals.length ? (
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {rentals.map((listing) => (
              <ListingCard key={listing.slug} listing={listing} />
            ))}
          </div>
        ) : (
          <p className="mt-10 text-ink-muted">{t.rentals.empty}</p>
        )}
        {rented.length ? (
          <div className="mt-16">
            <h2 className="font-serif text-4xl text-navy">
              {t.rentals.rentedTitle}
            </h2>
            <p className="mt-3 max-w-2xl leading-7 text-ink-muted">
              {t.rentals.rentedBody}
            </p>
            <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {rented.map((listing) => (
                <ListingCard key={listing.slug} listing={listing} />
              ))}
            </div>
          </div>
        ) : null}
        <p className="mt-6 text-xs text-ink-muted">{t.rentals.disclaimer}</p>
      </section>

      <section id="maintenance" className="scroll-mt-28 bg-white/60 py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
              {t.rentals.maintenanceCta}
            </p>
            <h2 className="mt-3 font-serif text-4xl text-navy">
              {t.rentals.maintenanceTitle}
            </h2>
            <p className="mt-3 text-ink-muted">{t.rentals.maintenanceBody}</p>
            <p className="mt-6 font-serif text-4xl text-navy">Maria Cranford</p>
            <p className="mt-1 text-sm font-semibold uppercase tracking-[0.15em] text-gold-dark sm:text-base">
              {locale === "es" ? "Bróker y Administradora de Propiedades" : "Broker & Property Manager"}
            </p>
            <a
              href={site.rentalsPhone.href}
              className="mt-2 inline-block font-serif text-3xl text-navy"
            >
              {site.rentalsPhone.display}
            </a>
          </div>
          <MaintenanceForm />
        </div>
      </section>

      <section
        id="rental-form"
        className="mx-auto grid max-w-6xl scroll-mt-28 gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2"
      >
        <div>
          <h2 className="font-serif text-4xl text-navy">{t.rentals.applyTitle}</h2>
          <p className="mt-3 text-ink-muted">{t.rentals.applyBody}</p>
          <p className="mt-3 text-ink-muted">{t.contact.hours}</p>
        </div>
        <ContactForm defaultInterest="rent" />
      </section>
    </div>
  );
}

export function LegalPage({ kind }: { kind: "privacy" | "terms" }) {
  const { t } = useLanguage();
  const title = kind === "privacy" ? t.legal.privacyTitle : t.legal.termsTitle;
  const body = kind === "privacy" ? t.legal.privacyBody : t.legal.termsBody;

  return (
    <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
      <h1 className="font-serif text-5xl text-navy">{title}</h1>
      <p className="mt-8 leading-8 text-ink">{body}</p>
    </div>
  );
}
