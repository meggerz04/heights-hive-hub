import { ArrowUpRight, MessageSquareText } from "lucide-react";

const SmallBusinessSurveySection = () => (
  <section aria-labelledby="small-business-survey-title" className="border-y border-primary/15 bg-secondary/10 py-14 md:py-16">
    <div className="container mx-auto px-5">
      <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-[minmax(0,1fr)_260px] md:items-center md:gap-12">
        <div className="min-w-0">
          <span className="mb-3 block font-body text-xs font-bold uppercase tracking-widest text-primary">Calling all small business owners</span>
          <h2 id="small-business-survey-title" className="mb-5 font-heading text-3xl font-bold leading-tight text-foreground md:text-4xl">Help make it easier to open a small business.</h2>
          <div className="space-y-3 font-body text-base leading-relaxed text-muted-foreground">
            <p>Small businesses shape the culture, character and fabric of our neighborhood. But opening one isn't always easy.</p>
            <p>Whether you've opened a storefront, are working toward opening one or have encountered barriers along the way, your experience matters.</p>
            <p>Share your perspective through OpenShop's Small Business Storefront Opening Experience Survey and help inform better resources and support for entrepreneurs in our community and beyond.</p>
          </div>
        </div>
        <div className="min-w-0 md:border-l md:border-primary/20 md:pl-8">
          <div aria-hidden="true" className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
            <MessageSquareText className="h-6 w-6" />
          </div>
          <a href="https://tally.so/r/8Neva5?referral_source=shoptheheights&distribution_channel=website" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 font-body font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
            Share Your Experience
            <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <p className="mt-4 font-body text-sm leading-relaxed text-muted-foreground">Available in multiple languages. Findings will be reported in aggregate.</p>
          <p className="mt-4 font-body text-xs leading-relaxed text-muted-foreground">A research initiative led by OpenShop.</p>
        </div>
      </div>
    </div>
  </section>
);

export default SmallBusinessSurveySection;