import { FEATURED_PROJECTS, PORTFOLIO_URLS, SITE_IDENTITY } from "@/brand/site-identity";

const PERSON_ID = `${SITE_IDENTITY.v1}/#person`;
const PARENT_WEBSITE_ID = `${SITE_IDENTITY.v1}/#website`;
const WAITLIST_WEBSITE_ID = `${SITE_IDENTITY.waitlistUrl}/#website`;
const WAITLIST_WEBPAGE_ID = `${SITE_IDENTITY.waitlistUrl}/#webpage`;
const PROJECTS_LIST_ID = `${SITE_IDENTITY.waitlistUrl}/#projects`;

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
      name: "Yanis HARRAT · Liste d'invités du portfolio v2",
      description:
        "Liste d'invités pour l'ouverture de la deuxième version du portfolio de Yanis HARRAT, technicien systèmes et réseaux à Paris.",
      inLanguage: "fr-FR",
      isPartOf: { "@id": WAITLIST_WEBSITE_ID },
      about: { "@id": PERSON_ID },
      author: { "@id": PERSON_ID },
      mainEntity: { "@id": PROJECTS_LIST_ID },
      significantLink: [
        PORTFOLIO_URLS.home,
        PORTFOLIO_URLS.projects,
        PORTFOLIO_URLS.activeDirectory,
        PORTFOLIO_URLS.homelab,
        PORTFOLIO_URLS.appkite,
        PORTFOLIO_URLS.veille,
        PORTFOLIO_URLS.cv,
        PORTFOLIO_URLS.contact,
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
      description: SITE_IDENTITY.alternanceSummary,
      url: SITE_IDENTITY.v1,
      email: `mailto:${SITE_IDENTITY.email}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: SITE_IDENTITY.location,
        addressCountry: SITE_IDENTITY.country,
      },
      knowsAbout: [
        "Windows Server 2025",
        "Active Directory",
        "Proxmox",
        "Docker",
        "OPNsense",
        "VLAN",
        "Swift",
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
