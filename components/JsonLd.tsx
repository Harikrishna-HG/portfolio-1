import { education, languages, profile, skills } from "@/lib/data";
import { siteDescription, siteName, siteTitle, siteUrl } from "@/lib/site";

/**
 * JSON-LD structured data for search engines (Google, Bing), rendered once in
 * the root layout. A `ProfilePage` whose `mainEntity` is the `Person`, plus the
 * `WebSite`, all linked by `@id`. Every field is derived from `lib/data.ts`,
 * so it stays in sync with what the page shows.
 */
export default function JsonLd() {
  const personId = `${siteUrl}/#person`;
  const websiteId = `${siteUrl}/#website`;
  const knowsAbout = Array.from(
    new Set(skills.flatMap((group) => group.keywords)),
  );
  // `location` is "City, Country"; the first part is the locality.
  const locality = profile.location?.en.split(",")[0]?.trim();

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${siteUrl}/#profilepage`,
        url: siteUrl,
        name: siteTitle,
        inLanguage: "en",
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": personId },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: profile.name,
        url: siteUrl,
        ...(profile.photo ? { image: `${siteUrl}${profile.photo}` } : {}),
        jobTitle: profile.title.en,
        email: profile.email,
        description: siteDescription,
        address: {
          "@type": "PostalAddress",
          ...(locality ? { addressLocality: locality } : {}),
          addressCountry: "NP",
        },
        // The site itself is the `url`; `sameAs` lists other profiles only.
        sameAs: [
          profile.github,
          profile.linkedin,
          profile.twitter,
          profile.website,
        ].filter((link) => link && link.replace(/\/$/, "") !== siteUrl),
        knowsAbout,
        knowsLanguage: languages.map((language) => language.name.en),
        alumniOf: education.map((item) => ({
          "@type": "CollegeOrUniversity",
          name: item.institution.en,
        })),
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: siteName,
        description: siteDescription,
        url: siteUrl,
        inLanguage: "en",
        publisher: { "@id": personId },
      },
    ],
  };

  // Escape "<" so no data value can close the <script> element early.
  const json = JSON.stringify(graph).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
