import { business } from "@/config/business";
import type { RouteRecord } from "@/config/routes";
import { services } from "@/config/services";
import type { FaqItem } from "@/content/pages";

const organizationId = `${business.canonicalOrigin}/#organization`;
const locationId = `${business.canonicalOrigin}/#location`;
const websiteId = `${business.canonicalOrigin}/#website`;

export function globalGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: business.displayName,
        url: business.canonicalOrigin,
      },
      {
        "@type": "AutoRepair",
        "@id": locationId,
        name: business.displayName,
        url: business.canonicalOrigin,
        telephone: business.phone.href.replace("tel:", ""),
        email: business.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: business.address.streetAddress,
          addressLocality: business.address.addressLocality,
          addressRegion: business.address.addressRegion,
          postalCode: business.address.postalCode,
          addressCountry: business.address.addressCountry,
        },
        parentOrganization: { "@id": organizationId },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: business.canonicalOrigin,
        name: business.displayName,
        publisher: { "@id": organizationId },
        inLanguage: "en-CA",
      },
    ],
  };
}

export function pageGraph(
  route: RouteRecord,
  breadcrumbs: Array<{ name: string; path: string }>,
  faq?: FaqItem[],
) {
  const url = `${business.canonicalOrigin}${route.path === "/" ? "/" : route.path}`;
  const pageType = route.id === "faq"
    ? "FAQPage"
    : route.pageType === "guide"
      ? "Article"
      : route.pageType === "company"
    ? "AboutPage"
    : route.pageType === "contact"
      ? "ContactPage"
      : route.pageType === "hub" || route.pageType === "proof"
        ? "CollectionPage"
        : "WebPage";

  const graph: Array<Record<string, unknown>> = [
    {
      "@type": pageType,
      "@id": `${url}#webpage`,
      url,
      name: route.title,
      description: route.description,
      isPartOf: { "@id": websiteId },
      about: { "@id": locationId },
      inLanguage: "en-CA",
      dateModified: route.reviewedOn,
      ...(route.pageType === "guide"
        ? {
            headline: route.title,
            author: { "@id": organizationId },
            publisher: { "@id": organizationId },
            mainEntityOfPage: { "@id": `${url}#webpage` },
          }
        : {}),
      ...(route.id === "faq" && faq
        ? {
            mainEntity: faq.map((item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: { "@type": "Answer", text: item.answer },
            })),
          }
        : {}),
    },
  ];

  if (breadcrumbs.length > 1) {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: breadcrumbs.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        item: `${business.canonicalOrigin}${item.path === "/" ? "/" : item.path}`,
      })),
    });
  }

  const service = services.find((item) => item.id === route.id);
  if (route.pageType === "service" && service) {
    graph.push({
      "@type": "Service",
      "@id": `${url}#service`,
      name: service.title,
      description: service.summary,
      provider: { "@id": locationId },
      url,
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}
