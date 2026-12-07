import { motion } from "framer-motion";
import { MapPin, ExternalLink, Trophy } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import InstagramIcon from "@/components/InstagramIcon";
import BingoMap from "@/components/BingoMapClient";
import { bingoBusinesses } from "@/data/bingoBusinesses";
import bingoCardFront from "@/assets/bingo-card-2026-front.png";
import hewsLogo from "@/assets/hews-logo.png";

const NON_HEWS_IDS = new Set(["lucky-honeybee", "the-alps", "hybrid", "the-cliff", "modcup"]);

const steps = [
  {
    title: "Picked up a card",
    text: "Players picked up a Bingo card at one of the 20 participating neighborhood businesses.",
  },
  {
    title: "Shopped the neighborhood",
    text: "Over November 27–29, players explored The Heights and collected stickers with their purchases.",
  },
  {
    title: "Entered the raffle",
    text: "Players with five or more stickers turned in their cards for raffle entries, with more stickers earning more entries.",
  },
];

const winners = ["Rachel F.", "Andrew H.", "Michelle K.", "Edania M.", "Doug M."];

const Bingo = () => {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="font-body text-sm font-semibold tracking-widest uppercase text-primary mb-4 block">
                November 27–29, 2026 · Event recap
              </span>
              <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground leading-tight mb-6">
                2026 Shop the Heights Bingo Recap
              </h1>
              <p className="font-body text-lg text-muted-foreground leading-relaxed mb-6">
                Over Thanksgiving weekend, 20 Heights businesses teamed up for a neighborhood-wide
                game of Bingo. Thanks to everyone who grabbed a card, stopped into a shop, or
                discovered a new favorite along the way. The game has wrapped, and you can still
                use the map below to explore the 1.3-mile route.
              </p>
              <p className="font-body text-muted-foreground leading-relaxed">
                Thank you for showing up for the independent businesses that make The Heights feel like home.
              </p>
              <div className="mt-8 flex items-center gap-4">
                <img
                  src={hewsLogo}
                  alt="Heights Entrepreneurial Women's Society logo"
                  className="h-20 w-20 rounded-full"
                />
                <p className="font-body text-sm text-muted-foreground leading-relaxed">
                  Presented by the{" "}
                  <a
                    href="https://www.hewsofjc.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-foreground underline decoration-primary/40 underline-offset-4 hover:text-primary transition-colors"
                  >
                    Heights Entrepreneurial Women's Society
                  </a>
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="relative"
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl bg-primary/10"
              />
              <img
                src={bingoCardFront}
                alt="Shop The Heights Bingo card featuring all 20 participating businesses"
                className="relative rounded-2xl border border-border shadow-lg w-full h-auto"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* How to play */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="font-body text-sm font-semibold tracking-widest uppercase text-primary mb-4 block">
              How it worked
            </span>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground">
              A weekend of shopping local
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-background rounded-2xl border border-border p-6 hover:border-primary/30 transition-all hover:shadow-lg"
              >
                <span className="font-heading text-4xl font-bold text-primary/30 block mb-4">
                  {i + 1}
                </span>
                <h3 className="font-heading text-xl font-bold text-foreground mb-2">{step.title}</h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">{step.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Winners */}
      <section className="py-20 bg-background" aria-labelledby="bingo-winners-heading">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <Trophy className="w-8 h-8 text-primary mx-auto mb-4" aria-hidden="true" />
          <h2 id="bingo-winners-heading" className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
            Congratulations to our winners!
          </h2>
          <p className="font-body text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-8">
            A big congratulations to our 2026 Bingo raffle winners, and a heartfelt thank-you to
            everyone who played. Every stop helped put our neighborhood businesses in the spotlight.
          </p>
          <ul className="flex flex-wrap justify-center gap-x-10 gap-y-4 mb-8">
            {winners.map((name) => (
              <li key={name} className="font-heading text-xl font-bold text-primary">{name}</li>
            ))}
          </ul>
          <p className="font-body text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            And to all 20 participating businesses: thank you for welcoming neighbors, sharing your
            spaces, and making this weekend possible. Keep exploring their shops below.
          </p>
        </div>
      </section>

      {/* Shop-local message */}
      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <p className="font-heading text-2xl md:text-3xl font-semibold text-primary-foreground leading-snug">
            When you shop local, you invest in The Heights — supporting the people behind our
            storefronts and keeping our neighborhood vibrant, connected, and full of character.
          </p>
        </div>
      </section>

      {/* Map */}
      <BingoMap businesses={bingoBusinesses} />

      {/* Business list */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="font-body text-sm font-semibold tracking-widest uppercase text-primary mb-4 block">
              Participating Businesses
            </span>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground">
              20 Neighborhood Favorites
            </h2>
            <p className="font-body text-muted-foreground mt-4 max-w-xl mx-auto">
              These shops made Bingo weekend possible. Visit an old favorite or discover a new one
              — there’s plenty to explore long after the game.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[...bingoBusinesses]
              .sort((a, b) => a.name.localeCompare(b.name))
              .map((biz, i) => (
              <motion.div
                key={biz.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 3) * 0.1 }}
                className="relative bg-background rounded-2xl border border-border p-6 flex flex-col hover:border-primary/30 transition-all hover:shadow-lg"
              >
                {!NON_HEWS_IDS.has(biz.id) && (
                  <img
                    src={hewsLogo}
                    alt="HEWS member"
                    title="HEWS member"
                    loading="lazy"
                    className="absolute top-3 right-3 h-9 w-9 rounded-full opacity-90"
                  />
                )}
                <div className="flex items-center gap-3 mb-3 pr-8">
                  {biz.logo && (
                    <img
                      src={biz.logo}
                      alt={`${biz.name} logo`}
                      loading="lazy"
                      className="h-16 w-16 shrink-0 rounded-full border border-border object-cover"
                    />
                  )}
                  <h3 className="font-heading text-xl font-bold text-foreground">{biz.name}</h3>
                </div>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(biz.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-2 mb-4"
                >
                  <MapPin className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                  <span className="font-body text-sm text-muted-foreground group-hover:text-foreground transition-colors leading-relaxed">
                    {biz.address}
                  </span>
                </a>
                {biz.id === "rudo-plants" && (
                  <p className="font-body text-xs text-muted-foreground italic leading-relaxed mb-4 -mt-2">
                    Popping up at Varsity Pilates while their shop is under construction
                  </p>
                )}
                <div className="mt-auto flex flex-wrap gap-2">
                  {biz.website && (
                    <a
                      href={biz.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-body text-xs font-semibold uppercase tracking-wide text-primary border border-primary/20 bg-primary/10 rounded-lg px-3 py-1.5 hover:bg-primary/15 transition-colors"
                    >
                      Website <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                  {biz.instagram && (
                    <a
                      href={biz.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-body text-xs font-semibold uppercase tracking-wide text-primary border border-primary/20 bg-primary/10 rounded-lg px-3 py-1.5 hover:bg-primary/15 transition-colors"
                    >
                      <InstagramIcon className="w-3.5 h-3.5" /> Instagram
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing message */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 text-center max-w-2xl">
          <p className="font-body text-lg text-muted-foreground leading-relaxed">
            Local shops keep our neighborhood walkable, welcoming, and uniquely ours. Thanks for
            being part of 2026 Shop The Heights Bingo — and for continuing to shop The Heights.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Bingo;
