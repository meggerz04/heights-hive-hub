import { createFileRoute } from "@tanstack/react-router";
import Bingo from "@/pages/Bingo";
import { seoHead } from "@/lib/seo";

const description =
  "Celebrate 2026 Shop The Heights Bingo: meet the raffle winners, thank 20 participating Jersey City Heights businesses, and explore the 1.3-mile neighborhood route.";

export const Route = createFileRoute("/bingo")({
  head: () =>
    seoHead({
      title: "2026 Bingo Recap | Shop The Heights",
      description,
      path: "/bingo",
      image: "/og-bingo.png",
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "Event",
        name: "Shop The Heights Bingo",
        description,
        startDate: "2026-11-27",
        endDate: "2026-11-29",
        location: {
          "@type": "Place",
          name: "Jersey City Heights",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Jersey City",
            addressRegion: "NJ",
            addressCountry: "US",
          },
        },
        organizer: {
          "@type": "Organization",
          name: "Heights Entrepreneurial Women's Society (HEWS)",
          url: "https://www.hewsofjc.com",
        },
        image: "https://shoptheheightsjc.com/og-bingo.png",
        url: "https://shoptheheightsjc.com/bingo",
      },
    }),
  component: Bingo,
});
