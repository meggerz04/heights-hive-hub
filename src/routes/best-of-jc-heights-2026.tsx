import { createFileRoute } from "@tanstack/react-router";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Award, ArrowDown, ArrowUpRight, Globe, Heart, MapPin, Maximize2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import InstagramIcon from "@/components/InstagramIcon";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { heightsWinners2026, type HeightsWinner } from "@/data/heightsWinners2026";
import { seoHead, SITE_URL } from "@/lib/seo";
import winnerBadge from "@/assets/best-of-jersey-city-2026-winner.png.asset.json";
import winnersMap from "@/assets/heights-winners-map-2026.png.asset.json";

const path = "/best-of-jc-heights-2026";
const description = "Celebrate 28 Jersey City Heights winners of the 2026 Best of Jersey City awards, plus three coming soon. Explore the neighborhood map and discover your next local favorite.";
const pageUrl = `${SITE_URL}${path}`;
const winnerId = (winner: HeightsWinner) => `winner-${winner.instagram}`;

export const Route = createFileRoute("/best-of-jc-heights-2026")({
  head: () => {
    const head = seoHead({
    title: "Best of Jersey City Heights 2026 | Shop The Heights",
    description,
    path,
    image: `${SITE_URL}${winnersMap.url}`,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [{
      "@type": "CollectionPage",
      "@id": `${pageUrl}#page`,
      name: "Best of Jersey City Heights 2026",
      description,
      url: pageUrl,
      inLanguage: "en-US",
      image: `${SITE_URL}${winnersMap.url}`,
      publisher: { "@type": "Organization", name: "Shop The Heights", url: SITE_URL },
      spatialCoverage: { "@type": "Place", name: "Jersey City Heights, New Jersey" },
      citation: "https://www.hobokengirl.com/best-of-hoboken-jersey-city-2026-winners/",
      breadcrumb: { "@id": `${pageUrl}#breadcrumbs` },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: heightsWinners2026.length,
        itemListOrder: "https://schema.org/ItemListUnordered",
        itemListElement: heightsWinners2026.map((winner, index) => ({
          "@type": "ListItem", position: index + 1, name: winner.name,
          url: `${pageUrl}#${winnerId(winner)}`,
          item: {
            "@type": "Organization",
            "@id": `${pageUrl}#${winnerId(winner)}`,
            name: winner.name,
            ...(winner.website ? { url: winner.website } : {}),
            sameAs: [`https://www.instagram.com/${winner.instagram}/`],
            award: winner.awards.map((award) => `${award} — The Hoboken Girl, Best of ${winner.hobokenWinner ? "Hoboken" : "Jersey City"} 2026`),
            ...(winner.comingSoon ? {
              description: `Coming soon to Jersey City Heights. Planned location: ${winner.address}.${winner.currentAddress ? ` Current location: ${winner.currentAddress}.` : ""}`,
            } : {
              address: { "@type": "PostalAddress", streetAddress: winner.address, addressLocality: "Jersey City", addressRegion: "NJ", addressCountry: "US" },
            }),
          },
        })),
      },
      }, {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumbs`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Shop The Heights", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Best of Jersey City Heights 2026", item: pageUrl },
        ],
      }],
    },
    });
    return {
      ...head,
      meta: [
        ...head.meta.filter((meta) => !("property" in meta && meta.property && ["og:image:width", "og:image:height"].includes(meta.property))),
        { property: "og:image:width", content: "1620" },
        { property: "og:image:height", content: "675" },
        { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
      ],
    };
  },
  component: HeightsAwardsPage,
});

function WinnerCard({ winner }: { winner: HeightsWinner }) {
  return (
    <article id={winnerId(winner)} className={`grid h-full scroll-mt-24 overflow-hidden rounded-2xl border bg-background sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] ${winner.comingSoon ? "border-dashed border-primary/60" : "border-border"}`}>
      <div className="min-w-0 border-b border-primary/15 bg-primary/10 p-6 sm:border-r sm:border-b-0">
        <Award className="mb-4 h-8 w-8 text-primary" aria-hidden="true" />
        <p className="mb-4 font-body text-[10px] font-bold uppercase tracking-widest text-primary">Best of {winner.hobokenWinner ? "Hoboken" : "Jersey City"} · 2026</p>
        <ul className="space-y-4 font-heading text-xl font-bold leading-snug text-primary" aria-label={`${winner.name} award categories`}>
          {winner.awards.map((award) => <li key={award}>{award}</li>)}
        </ul>
      </div>
      <div className="flex min-w-0 flex-col p-6">
      <h3 className="font-heading text-xl font-semibold leading-snug text-foreground">{winner.name}</h3>
      {winner.comingSoon && <span className="mt-3 self-start rounded-full bg-primary/10 px-3 py-1 font-body text-xs font-bold text-primary">Coming soon</span>}
      <div className="mt-4 flex items-start gap-2 font-body text-sm leading-relaxed text-muted-foreground">
        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
        <div>
          {winner.locationOnly ? <p>{winner.address}</p> : <a className="underline decoration-border underline-offset-4 hover:text-primary" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${winner.name}, ${winner.address}, Jersey City, NJ`)}`} target="_blank" rel="noopener noreferrer">{winner.address}<span className="sr-only"> (opens in a new tab)</span></a>}
          <p className="text-xs">Jersey City Heights, NJ</p>
          {winner.comingSoon && <p className="mt-1 text-xs italic">Planned Heights location.</p>}
          {winner.currentAddress && <p className="mt-2 text-xs">Current location: {winner.currentAddress}</p>}
        </div>
      </div>
      <div className="mt-auto flex flex-col items-start gap-3 pt-6">
        {winner.website && <a href={winner.website} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-body text-sm font-semibold text-primary hover:underline underline-offset-4" aria-label={`Visit ${winner.name} website (opens in a new tab)`}>
          <Globe className="h-4 w-4 shrink-0" aria-hidden="true" /><span>Visit website</span><ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        </a>}
        {winner.instagram ? <a href={`https://www.instagram.com/${winner.instagram}/`} target="_blank" rel="noopener noreferrer" className="inline-flex max-w-full items-center gap-2 font-body text-sm font-semibold text-primary hover:underline underline-offset-4">
          <InstagramIcon className="h-4 w-4 shrink-0" /><span className="break-all">@{winner.instagram}</span><span className="sr-only"> (opens in a new tab)</span>
        </a> : <p className="font-body text-xs text-muted-foreground">Instagram handle to be confirmed.</p>}
      </div>
      </div>
    </article>
  );
}

function HeightsAwardsPage() {
  const communityRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: communityRef, offset: ["start end", "end start"] });
  const upperCirclesY = useTransform(scrollYProgress, [0, 1], [36, -36]);
  const lowerCirclesY = useTransform(scrollYProgress, [0, 1], [-28, 28]);
  const neighborhoodWinners = heightsWinners2026.filter((winner) => !winner.comingSoon);
  const comingSoon = heightsWinners2026.filter((winner) => winner.comingSoon);
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-16">
        <section className="border-b border-border bg-primary/5 py-16 md:py-24">
          <div className="container mx-auto max-w-6xl px-5">
            <div className="grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_288px] lg:grid-cols-[minmax(0,1fr)_320px]">
              <div>
                <p className="mb-5 font-body text-sm font-bold uppercase tracking-widest text-primary">Community voted. Heights celebrated.</p>
                <h1 className="max-w-3xl font-heading text-4xl font-bold leading-tight text-foreground md:text-6xl">The best of 2026.<br /><span className="text-primary">Right here in The Heights.</span></h1>
                <p className="mt-6 max-w-2xl font-body text-lg leading-relaxed text-muted-foreground">Congratulations to the 28 Heights winners in The Hoboken Girl’s 2026 Best of Jersey City! Find your favorites, pick a new spot to visit, and stop in to say congrats.</p>
                <a href="#winners-map" className="mt-8 inline-flex items-center gap-3 rounded-full bg-primary px-7 py-3.5 font-body font-semibold text-primary-foreground transition-colors hover:bg-primary/90">Explore the neighborhood <ArrowDown className="h-4 w-4" aria-hidden="true" /></a>
              </div>
              <div className="mx-auto h-60 w-60 overflow-hidden rounded-full md:h-72 md:w-72 lg:h-80 lg:w-80">
                <img src={winnerBadge.url} width={496} height={650} fetchPriority="high" alt="The Jersey City Girl Best of Jersey City Winner 2026 badge" className="h-full w-full object-cover object-center" />
              </div>
            </div>
          </div>
        </section>

        <section id="winners-map" aria-labelledby="map-title" className="scroll-mt-20 py-14 md:py-20">
          <div className="container mx-auto max-w-6xl px-5">
            <div className="mb-7 grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
              <div><h2 id="map-title" className="font-heading text-3xl font-bold text-foreground md:text-4xl">Your next walk, mapped.</h2><p className="mt-3 font-body text-muted-foreground">28 neighborhood winners + 3 coming soon. So many reasons to take the long way home.</p></div>
              <Dialog>
                <DialogTrigger asChild><button className="inline-flex items-center justify-center gap-2 rounded-full border border-primary/30 px-5 py-2.5 font-body text-sm font-semibold text-primary hover:bg-primary/5"><Maximize2 className="h-4 w-4" aria-hidden="true" />View larger map</button></DialogTrigger>
                <DialogContent className="w-[96vw] max-w-[1700px] rounded-2xl p-5">
                  <DialogTitle className="pr-8 font-heading">2026 Heights winners map</DialogTitle>
                  <DialogDescription className="font-body">Scroll across the map to explore. Dashed outlines mark the three coming-soon businesses.</DialogDescription>
                  <div className="max-h-[75vh] overflow-auto rounded-xl"><img src={winnersMap.url} width={1620} height={675} alt="Map of the 28 Heights winners and three coming-soon businesses, with labeled neighborhood streets" className="w-full min-w-[1200px] max-w-none" /></div>
                </DialogContent>
              </Dialog>
            </div>
            <figure><img src={winnersMap.url} width={1620} height={675} loading="lazy" alt="Shop The Heights map of the 2026 neighborhood award winners; dashed labels identify Baking Mama, Madame Meats, and Between Two Slices as coming soon" className="h-auto w-full rounded-2xl border border-primary/20" /><figcaption className="mt-4 flex items-start gap-2 font-body text-sm leading-relaxed text-muted-foreground"><span className="mt-1 inline-block h-3 w-5 shrink-0 rounded-sm border border-dashed border-primary" aria-hidden="true" />Dashed outlines mark three award winners coming soon to The Heights. Baking Mama is a Best of Hoboken winner expanding into the neighborhood.</figcaption></figure>
          </div>
        </section>

        <section ref={communityRef} aria-label="The culture of The Heights" className="community-spotlight relative isolate overflow-hidden py-16 md:py-20">
          <motion.div aria-hidden="true" data-testid="community-upper-circle" style={{ y: reducedMotion ? 0 : upperCirclesY }} className="pointer-events-none absolute -left-40 -top-44 h-96 w-96 rounded-full border border-primary-foreground/10" />
          <motion.div aria-hidden="true" style={{ y: reducedMotion ? 0 : upperCirclesY }} className="pointer-events-none absolute -left-24 -top-28 h-64 w-64 rounded-full border border-primary-foreground/10" />
          <motion.div aria-hidden="true" style={{ y: reducedMotion ? 0 : lowerCirclesY }} className="pointer-events-none absolute -bottom-56 -right-28 h-[28rem] w-[28rem] rounded-full border border-secondary/25" />
          <motion.div aria-hidden="true" style={{ y: reducedMotion ? 0 : lowerCirclesY }} className="pointer-events-none absolute -bottom-40 -right-12 h-80 w-80 rounded-full border border-secondary/20" />
          <div className="relative mx-auto max-w-3xl px-6 text-center">
            <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-primary-foreground/20 bg-primary-foreground/10"><Heart className="h-6 w-6 text-primary-foreground" aria-hidden="true" /></div>
            <p className="font-heading text-2xl font-semibold leading-relaxed text-primary-foreground md:text-3xl">So much of the culture of The Heights is built in its small businesses.</p>
            <div aria-hidden="true" className="mx-auto my-6 h-0.5 w-12 rounded-full bg-secondary" />
            <p className="font-body text-base leading-relaxed text-primary-foreground/90 md:text-lg">It’s where we run into neighbors, make friends, and build the little routines that make this neighborhood ours. We’re lucky to call The Heights home, and we’re proud to celebrate the people who make it feel that way.</p>
          </div>
        </section>

        <section aria-labelledby="winners-title" className="py-16 md:py-20">
          <div className="container mx-auto max-w-6xl px-5">
            <p className="mb-3 font-body text-sm font-bold uppercase tracking-widest text-primary">The people & places that make us proud</p>
            <h2 id="winners-title" className="font-heading text-3xl font-bold text-foreground md:text-4xl">Meet our neighborhood winners.</h2>
            <p className="mb-9 mt-4 font-body text-muted-foreground">A favorite around every corner. Listed alphabetically, so it’s easy to find yours.</p>
            <div className="grid gap-5 lg:grid-cols-2">{neighborhoodWinners.map((winner) => <WinnerCard key={winner.name} winner={winner} />)}</div>
            <div className="mb-8 mt-16"><h2 className="font-heading text-3xl font-bold text-foreground">A little more to look forward to.</h2><p className="mt-4 font-body leading-relaxed text-muted-foreground">Three award winners are putting down roots in The Heights. We can’t wait to welcome them.</p></div>
            <div className="grid gap-5 lg:grid-cols-2">{comingSoon.map((winner) => <WinnerCard key={winner.name} winner={winner} />)}</div>
          </div>
        </section>

        <section className="border-t border-border pb-16 pt-10">
          <div className="mx-auto max-w-3xl px-5 font-body text-sm leading-relaxed text-muted-foreground">
            <h2 className="mb-3 font-heading text-lg font-semibold text-foreground">A celebration chosen by the community.</h2>
            <p>The nominees and winners of these awards are determined entirely by Hoboken Girl / Jersey City Girl readers and community members through the nomination and voting process. The Best of Hoboken + Jersey City Awards are not sponsored or paid for by the businesses featured. This is an editorial initiative created to celebrate the local businesses and people who make our communities special.</p>
            <p className="mt-4">This neighborhood spotlight is curated by Shop The Heights. <a href="https://www.hobokengirl.com/best-of-hoboken-jersey-city-2026-winners/" target="_blank" rel="noopener noreferrer" className="underline decoration-border underline-offset-4 hover:text-primary">View the full 2026 awards list on The Hoboken Girl<span className="sr-only"> (opens in a new tab)</span></a>.</p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
