import {
  FEATURED_PROJECTS,
  PORTFOLIO_URLS,
  SITE_IDENTITY,
  WAITLIST_FAQ_ITEMS,
} from "@/brand/site-identity";

const PERSON_ID = `${SITE_IDENTITY.v1}/#person`;
const PARENT_WEBSITE_ID = `${SITE_IDENTITY.v1}/#website`;
const WAITLIST_WEBSITE_ID = `${SITE_IDENTITY.waitlistUrl}/#website`;
const WAITLIST_WEBPAGE_ID = `${SITE_IDENTITY.waitlistUrl}/#webpage`;
const PROJECTS_LIST_ID = `${SITE_IDENTITY.waitlistUrl}/#projects`;
const FAQ_ID = `${SITE_IDENTITY.waitlistUrl}/#faq`;

const projectEntries = Object.values(FEATURED_PROJECTS);

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": WAITLIST_WEBSITE_ID,
      url: SITE_IDENTITY.waitlistUrl,
      name: "Liste d'invités · Portfolio v2 de Yanis HARRAT",
      inLanguage: "fr-FR",
      isPartOf: {
        "@type": "WebSite",
        "@id": PARENT_WEBSITE_ID,
        name: SITE_IDENTITY.canonicalName,
        url: SITE_IDENTITY.v1,
      },
      publisher: { "@id": PERSON_ID },
    },
    {
      "@type": "WebPage",
      "@id": WAITLIST_WEBPAGE_ID,
      url: SITE_IDENTITY.waitlistUrl,
      name: "Liste d'invités du portfolio v2 · Yanis HARRAT",
      description:
        "Liste d'invités pour l'ouverture de la deuxième version du portfolio de Yanis HARRAT, technicien systèmes et réseaux à Paris, reliée au portfolio actuel sur yanis-harrat.com.",
      inLanguage: "fr-FR",
      dateModified: "2026-11-28",
      isPartOf: { "@id": WAITLIST_WEBSITE_ID },
      about: { "@id": PERSON_ID },
      author: { "@id": PERSON_ID },
      mainEntity: { "@id": PROJECTS_LIST_ID },
      hasPart: [{ "@id": PROJECTS_LIST_ID }, { "@id": FAQ_ID }],
      potentialAction: {
        "@type": "RegisterAction",
        name: "S'inscrire sur la liste d'invités du portfolio v2",
        target: `${SITE_IDENTITY.waitlistUrl}/#signup`,
      },
      significantLink: [
        PORTFOLIO_URLS.home,
        PORTFOLIO_URLS.projects,
        PORTFOLIO_URLS.activeDirectory,
        PORTFOLIO_URLS.homelab,
        PORTFOLIO_URLS.appkite,
        PORTFOLIO_URLS.veille,
        PORTFOLIO_URLS.veilleDepannage,
        PORTFOLIO_URLS.veilleTechnicien,
        PORTFOLIO_URLS.cv,
        PORTFOLIO_URLS.contact,
        PORTFOLIO_URLS.legal,
      ],
    },
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: SITE_IDENTITY.canonicalName,
      alternateName: SITE_IDENTITY.name,
      givenName: SITE_IDENTITY.givenName,
      familyName: SITE_IDENTITY.familyName,
      jobTitle: SITE_IDENTITY.role,
      description: `${SITE_IDENTITY.experienceSummary} ${SITE_IDENTITY.alternanceSummary}`,
      url: SITE_IDENTITY.v1,
      image: `${SITE_IDENTITY.v1}/images/yanis-harrat.jpg`,
      email: `mailto:${SITE_IDENTITY.email}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: SITE_IDENTITY.location,
        addressRegion: SITE_IDENTITY.region,
        addressCountry: SITE_IDENTITY.country,
      },
      knowsAbout: [
        "Windows Server 2025",
        "Active Directory",
        "AD DS",
        "DNS",
        "DHCP",
        "GPO",
        "DFS-R",
        "Microsoft 365",
        "Entra ID",
        "Intune",
        "Proxmox",
        "Docker",
        "OPNsense",
        "VLAN",
        "Traefik",
        "WireGuard",
        "Swift",
        "SwiftUI",
        "macOS",
      ],
      sameAs: [SITE_IDENTITY.v1, SITE_IDENTITY.linkedin, SITE_IDENTITY.github],
    },
    {
      "@type": "ItemList",
      "@id": PROJECTS_LIST_ID,
      name: "Projets au programme pendant la préparation de la v2",
      itemListElement: projectEntries.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "CreativeWork",
          name: project.title,
          description: project.text,
          url: project.href,
          author: { "@id": PERSON_ID },
          keywords: project.tags.join(", "),
        },
      })),
    },
    {
      "@type": "FAQPage",
      "@id": FAQ_ID,
      inLanguage: "fr-FR",
      mainEntity: WAITLIST_FAQ_ITEMS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answerPlain,
        },
      })),
    },
  ],
};

const serializedJsonLd = JSON.stringify(jsonLd).replace(/</g, "\\u003c");

export function WaitlistJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializedJsonLd }}
    />
  );
}
