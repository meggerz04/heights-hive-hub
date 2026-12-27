import { Link } from "@/lib/router-compat";
import { ArrowRight } from "lucide-react";
import winnerBadge from "@/assets/best-of-jersey-city-2026-winner.png.asset.json";

const HeightsAwardsPromoSection = () => {
  return (
    <section aria-labelledby="heights-awards-promo-title" className="py-20 md:py-24 bg-card">
      <div className="container mx-auto px-5">
        <div className="grid md:grid-cols-2 gap-10 md:gap-12 items-center max-w-5xl mx-auto">
          <div
            className="relative order-2 md:order-1"
          >
            <div aria-hidden="true" className="absolute inset-0 translate-x-2 translate-y-2 rounded-2xl bg-primary/15" />
            <div className="community-spotlight relative flex aspect-square items-center justify-center overflow-hidden rounded-2xl p-8">
              <div aria-hidden="true" className="absolute -left-28 -top-28 h-80 w-80 rounded-full border border-primary-foreground/15" />
              <div aria-hidden="true" className="absolute -bottom-28 -right-28 h-80 w-80 rounded-full border border-secondary/25" />
              <div className="relative aspect-square w-full max-w-80 overflow-hidden rounded-full">
                <img src={winnerBadge.url} width={496} height={650} alt="The Jersey City Girl Best of Jersey City Winner 2026 badge" className="h-full w-full object-cover object-center" loading="lazy" />
              </div>
            </div>
          </div>
          <div
            className="order-1 md:order-2"
          >
            <span className="font-body text-sm font-semibold tracking-widest uppercase text-primary mb-4 block">Community voted. Heights celebrated.</span>
            <h2 id="heights-awards-promo-title" className="font-heading text-3xl md:text-4xl font-bold text-foreground leading-tight mb-6">The best of 2026.<br />Right here in The Heights.</h2>
            <p className="font-body text-lg text-muted-foreground leading-relaxed mb-4">Congratulations to the 28 Heights winners in The Hoboken Girl’s 2026 Best of Jersey City! Find an old favorite or discover a new spot worth celebrating.</p>
            <p className="font-body text-muted-foreground leading-relaxed mb-8">Explore our neighborhood map, meet the winners, and get a first look at three award-winning businesses coming soon to The Heights.</p>
            <Link to="/best-of-jc-heights-2026" className="inline-flex items-center gap-3 bg-primary text-primary-foreground font-body font-semibold px-8 py-4 rounded-full hover:bg-primary/90 transition-colors">Meet the Winners<ArrowRight className="w-4 h-4" aria-hidden="true" /></Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeightsAwardsPromoSection;
