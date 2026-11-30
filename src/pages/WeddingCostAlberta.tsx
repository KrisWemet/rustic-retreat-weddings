import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import PageTransition from "@/components/PageTransition";
import ScrollReveal from "@/components/ScrollReveal";
import SEO from "@/components/SEO";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import GuideFaq, { type GuideFaqItem } from "@/components/GuideFaq";
import { CheckCircle } from "lucide-react";
import content from "@/data/site-content.json";
import { DEFAULT_SEASON } from "@/data/seasons";

import heroImage from "@/assets/gallery/head-table.webp";

const packages = content.packages.packages;
const threeDay = packages.find((pkg) => pkg.shortName === "3-Day") ?? packages[packages.length - 1];
const fiveDay = packages.find((pkg) => pkg.shortName === "5-Day") ?? packages[0];
const traditional = content.packages.pricingComparison.traditional;
// site-content.json writes ranges as "$8,000-15,000"; the copy style uses "to".
const toRange = (text: string) => text.replace(/(\d)-\$?(\d)/g, "$1 to $$$2");
const traditionalTotal = toRange(traditional.total).replace(/^Often /, "");

const included = [
  "The whole 65-acre property for your stay, with one wedding per weekend",
  "The newlywed cabin, which sleeps 4 and comes stocked with bedding, cookware and a Keurig",
  "Overnight camping for up to 60 guests in tents and RVs (8 RVs included)",
  "Picnic tables and hand-built benches for 80 guests, and the clear-top gazebo",
  "An outdoor dance floor, a Bluetooth sound system and wireless microphones",
  "The décor collection: arches, vases, candle holders, greenery, signs and fabrics",
  "The bridal suite with two hair and makeup stations, and the wash house with two hot showers",
  "A stocked firewood shed and propane for the cabin deck BBQ",
];

const budgetFor = [
  {
    title: "Food",
    text: "There's no in-house caterer and no kitchen on site, so you hire a caterer or food truck, or cook for everyone yourselves. Plan for every meal guests are here for, not only the reception dinner.",
    link: { to: "/wedding-catering-lac-ste-anne-county", label: "How catering works here" },
  },
  {
    title: "Alcohol and the licence",
    text: "You buy your own, with no corkage fees or drink minimums. Alberta requires an AGLC Special Event Licence in the host's name whenever alcohol is served. It's inexpensive, and we'll tell you what to apply for.",
  },
  {
    title: "Drinking water",
    text: "There's potable water on site, but the supply is limited. Plan on bottled water or 5-gallon jugs with a dispenser for your guests.",
  },
  {
    title: "Your vendors",
    text: "Photographer, officiant, florist, DJ or band: you choose them, book them and pay them directly. No vendor is mandatory, and there are no minimum spends.",
  },
  {
    title: "Small things for the weekend",
    text: "Thermacell repellers for the gazebo, candles and batteries for the décor, and a party tent to keep on standby for the ceremony if you want rain cover. The gazebo already covers the reception.",
  },
  {
    title: "Extras that only apply sometimes",
    text: "Optional coordination (quoted on request), an early décor drop-off fee, RVs beyond the included 8, and a small cleaning fee if your dog stays in the cabin. GST is added to the package price.",
  },
];

const faqs: GuideFaqItem[] = [
  {
    question: "How much does a wedding venue cost in Alberta?",
    answer: `At a traditional Edmonton or Alberta venue, renting the space for about six hours often costs $8,000 to $15,000 or more, before hotel rooms, a rehearsal dinner space, a next-day brunch and décor rentals. Together those often come to ${traditionalTotal}. At Rustic Retreat, the ${DEFAULT_SEASON} venue price is $${threeDay.price} for the 3-day weekend or $${fiveDay.price} for the 5-day experience, with camping, the cabin and the décor collection included. Prices are in CAD and GST is extra.`,
  },
  {
    question: "Are there hidden fees at Rustic Retreat?",
    answer:
      "There are no per-plate catering minimums, mandatory vendors, corkage fees or nightly camping charges. A few extras can apply, and each one is set out in your contract: RVs beyond the included 8, an early décor drop-off fee, a small pet cleaning fee for the cabin, and a cleaning fee from the damage deposit if the property needs a lot of extra cleanup. GST is added to the package price.",
  },
  {
    question: "Do you offer payment plans?",
    answer:
      "Yes. Most couples choose a staged plan that spreads payments between booking day and the wedding weekend. A signed agreement and a booking deposit hold your date. If the wedding is less than 90 days away, the full price is due when you book.",
  },
  {
    question: "What's the cheapest way to host a wedding in Alberta?",
    answer:
      "The biggest savings usually come from the venue and the bar. A multi-day venue with camping replaces hotel rooms and separate spaces for the rehearsal dinner and brunch. Bringing your own alcohol avoids corkage and bar minimums, and using an included décor collection avoids rental fees. Food is the line that varies most, from a full caterer to a food truck to family cooking over the weekend.",
  },
  {
    question: "Is the price per person?",
    answer:
      "No. The package price covers the property, not a headcount. Weddings here work best with 60 to 80 guests, with seating for 80 and a maximum of 100. There's no minimum guest count, so the price is the same for an elopement.",
  },
];

const WeddingCostAlberta = () => {
  return (
    <PageTransition>
      <SEO
        title="How Much Does a Wedding Cost in Alberta?"
        description="What an Alberta wedding venue costs, where the money goes, and what you'll still budget for. Rustic Retreat's multi-day packages include camping for 60 guests."
        path="/wedding-cost-alberta"
        image={heroImage}
        keywords={["how much does a wedding cost in alberta", "wedding venue cost alberta", "wedding venue cost edmonton", "affordable wedding venue alberta", "budget wedding alberta", "all-inclusive wedding venue alberta"]}
      />
      <BreadcrumbSchema />
      <div className="min-h-screen">
        <Navigation />

        <PageHero
          backgroundImage={heroImage}
          backgroundImageAlt="Newlyweds laughing at their head table under the gazebo at Rustic Retreat"
          title="How Much Does a Wedding Cost in Alberta?"
          subtitle="Where the money goes at a traditional venue, what a weekend here costs, and what you'll still need to budget for."
        />

        <section className="section">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <ScrollReveal>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">The Short Answer</h2>
                <p className="text-lg mb-6 text-muted-foreground">
                  The venue and the guest list decide most of it. At a traditional Edmonton or Alberta venue, renting the space for about six hours often costs $8,000 to $15,000 or more before anyone eats. Couples then pay separately for hotel rooms, a rehearsal dinner space, a brunch the next day and décor rentals, which together often come to {traditionalTotal}.
                </p>
                <p className="text-lg text-muted-foreground">
                  At Rustic Retreat, {DEFAULT_SEASON} venue pricing is ${threeDay.price} for the 3-day weekend (Friday to Sunday) or ${fiveDay.price} for the 5-day experience (Thursday to Monday, or Friday to Tuesday). Prices are in CAD and GST is extra. That covers the whole property for the full stay, camping for up to 60 guests, the newlywed cabin and the décor collection.
                </p>
              </ScrollReveal>
            </div>
          </div>
        </section>

        <section className="section section-muted">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto grid gap-6 md:grid-cols-2">
              <ScrollReveal>
                <Card className="border-2 h-full">
                  <CardContent className="p-6">
                    <h2 className="text-2xl font-bold mb-4">A Traditional Alberta Venue</h2>
                    <ul className="space-y-2 mb-4 text-muted-foreground">
                      {traditional.items.map((item) => (
                        <li key={item}>{toRange(item)}</li>
                      ))}
                    </ul>
                    <p className="font-bold text-lg">Often {traditionalTotal}</p>
                    <p className="text-sm text-muted-foreground mt-2">Before food, drink and vendors.</p>
                  </CardContent>
                </Card>
              </ScrollReveal>
              <ScrollReveal delay={100}>
                <Card className="border-2 border-secondary h-full">
                  <CardContent className="p-6">
                    <h2 className="text-2xl font-bold mb-4">Rustic Retreat, {DEFAULT_SEASON}</h2>
                    <ul className="space-y-3 mb-4">
                      <li className="flex justify-between gap-4">
                        <span>{threeDay.name}<span className="block text-sm text-muted-foreground">{threeDay.duration}</span></span>
                        <strong>${threeDay.price}</strong>
                      </li>
                      <li className="flex justify-between gap-4">
                        <span>{fiveDay.name}<span className="block text-sm text-muted-foreground">{fiveDay.duration}</span></span>
                        <strong>${fiveDay.price}</strong>
                      </li>
                    </ul>
                    <p className="text-sm text-muted-foreground">
                      CAD, plus GST. Camping, the cabin, seating, the sound system and the décor collection are included. Food, drink and vendors are yours to choose.
                    </p>
                  </CardContent>
                </Card>
              </ScrollReveal>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <ScrollReveal>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">What the Package Includes</h2>
                <ul className="space-y-3 mb-8">
                  {included.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-secondary mt-1 flex-shrink-0" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Where Couples Save</h2>
                <p className="text-lg text-muted-foreground">
                  Most of the savings line up with the traditional costs above. Guests camp on the property instead of booking hotel rooms. The rehearsal dinner and the morning-after brunch happen here, so there's no second or third venue to rent. The décor collection replaces most rentals. And because you bring your own alcohol, there are no corkage fees or bar minimums, which is where many couples save the most.
                </p>
              </ScrollReveal>
            </div>
          </div>
        </section>

        <section className="section section-muted">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <ScrollReveal>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">What You'll Still Budget For</h2>
                <p className="text-lg text-muted-foreground mb-10 max-w-3xl">
                  The package covers the property. These costs sit outside it, and it's easier to plan for them from the start.
                </p>
              </ScrollReveal>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {budgetFor.map((item, idx) => (
                  <ScrollReveal key={item.title} delay={(idx % 2) * 100}>
                    <Card className="border-2 h-full">
                      <CardContent className="pt-6">
                        <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                        <p className="text-sm text-muted-foreground">{item.text}</p>
                        {item.link && (
                          <Link to={item.link.to} className="inline-block mt-3 text-sm text-secondary underline underline-offset-4">
                            {item.link.label}
                          </Link>
                        )}
                      </CardContent>
                    </Card>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        <GuideFaq title="Wedding Cost Questions" faqs={faqs} className="section" />

        <section className="section bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <ScrollReveal>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">See the Full Packages</h2>
              <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">
                The packages page has day-by-day timelines for both options. Every booking starts with a tour, in person or by video call.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link to="/packages">
                  <Button size="lg" variant="secondary" className="rounded-full px-8">Packages & Pricing</Button>
                </Link>
                <Link to="/contact">
                  <Button size="lg" variant="outline" className="rounded-full px-8 bg-transparent text-primary-foreground border-primary-foreground hover:bg-primary-foreground/10">Book a Tour</Button>
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </section>

        <Footer />
      </div>
    </PageTransition>
  );
};

export default WeddingCostAlberta;
