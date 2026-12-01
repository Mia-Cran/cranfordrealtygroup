import type { Metadata } from "next";
import { PageJsonLd } from "@/components/PageJsonLd";
import { PropertyManagementPage } from "@/components/pages/PropertyManagementPage";
import { pmCopy } from "@/content/propertyManagement";
import { absoluteUrl, pageMetadata, pages } from "@/content/seo";

export const metadata: Metadata = pageMetadata(pages.propertyManagement);

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${absoluteUrl(pages.propertyManagement.path)}#faq`,
  mainEntity: pmCopy.en.faqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};

export default function Page() {
  return (
    <>
      <PageJsonLd
        title={pages.propertyManagement.title}
        description={pages.propertyManagement.description}
        path={pages.propertyManagement.path}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Property Management", path: "/property-management" },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <PropertyManagementPage />
    </>
  );
}
