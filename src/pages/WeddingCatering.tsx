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
import { UtensilsCrossed, Sun, Droplets, Truck, ShieldCheck, Clock } from "lucide-react";

import heroImage from "@/assets/gallery/reception-table-4.webp";
import lauraRoseBuffet from "@/assets/gallery/Images/IMG_0030.webp";

const caterersNeedToKnow = [
  {
    icon: UtensilsCrossed,
    title: "There's no kitchen",
    text: "There's currently no kitchen or prep area on site. Caterers need to arrive ready to cook, hold and serve on their own, which food trucks and outdoor caterers are used to.",
  },
  {
    icon: Sun,
    title: "The power is solar",
    text: "The property runs entirely on solar power. If your caterer needs electricity, tell us early so we can plan for it; we bring in generators when needed and place them well away from the venue area.",
  },
  {
    icon: Droplets,
    title: "Water is limited",
    text: "There's potable water on site, but not much of it. Ask your caterer how they handle water for cooking and cleanup, and plan drinking water for guests separately.",
  },
  {
    icon: Truck,
    title: "Unloading and parking",
    text: "Vendors unload near the venue, then park near the house so the venue area stays clear for guests.",
  },
  {
    icon: ShieldCheck,
    title: "Insurance",
    text: "Every vendor needs their own liability insurance. Booking, communicating with and paying the caterer is up to you.",
  },
  {
    icon: Clock,
    title: "Your schedule",
    text: "You set arrival and setup times within your booking. Check-in is from 8am on your first day and checkout is at 8pm on your last.",
  },
];

const questionsToAsk = [
  "Can you cook and serve without a kitchen on site?",
  "Do you need power, and how much?",
  "Do you bring your own water for cooking and cleanup?",
  "What do you charge to travel to Lac Ste. Anne County, about an hour northwest of Edmonton?",
  "Do you carry liability insurance?",
  "Do you take your garbage and equipment with you at the end?",
  "Can you cover more than one meal over a multi-day weekend?",
];

const faqs: GuideFaqItem[] = [
  {
    question: "Do we have to use a specific caterer at Rustic Retreat?",
    answer:
      "No. There are no mandatory vendors and no per-plate catering minimums. You can hire any caterer or food truck, or cook for everyone yourselves. Laura Rose Catering and the Curbside by A Cappella food truck have both worked here, and we're happy to share other vendors we trust.",
  },
  {
    question: "Is there a kitchen for the caterer?",
    answer:
      "Not currently. There's no kitchen or prep area on site, so caterers need to be self-sufficient. The newlywed cabin has cookware and a deck BBQ with propane included, which suits small meals for the couple and family, not catering for a full guest list.",
  },
  {
    question: "Can we have a food truck at our wedding?",
    answer:
      "Yes. Food trucks work well here because they bring their own kitchen. The Curbside by A Cappella food truck has served weddings on the property. Tell us early if the truck needs power, since the property runs on solar.",
  },
  {
    question: "Can we bring our own alcohol?",
    answer:
      "Yes. There are no corkage fees, no drink minimums and no requirement to buy alcohol through us. Alberta requires an AGLC Special Event Licence in the host's name whenever alcohol is served. If you hire a bar service, make sure it's licensed and insured.",
  },
  {
    question: "Which caterers serve Lac Ste. Anne County?",
    answer:
      "Rustic Retreat is at 3121 Township Road 572A in Lac Ste. Anne County, near Lac La Nonne: 99 km northwest of Edmonton and about 15 minutes from Barrhead and Onoway. Caterers based in Edmonton and the surrounding towns can reach it, so ask each one about travel fees. Laura Rose Catering and the Curbside by A Cappella food truck have both worked here.",
  },
];

const WeddingCatering = () => {
  return (
    <PageTransition>
      <SEO
        title="Wedding Catering in Lac Ste. Anne County"
        description="How catering works at Rustic Retreat near Lac La Nonne: bring any caterer or food truck, no minimums or corkage, and what caterers need to know about an off-grid site."
        path="/wedding-catering-lac-ste-anne-county"
        image={heroImage}
        keywords={["wedding caterers lac ste anne county", "wedding catering near edmonton", "lac la nonne wedding catering", "food truck wedding alberta", "bring your own caterer wedding venue alberta", "wedding venue no catering minimum"]}
      />
      <BreadcrumbSchema />
      <div className="min-h-screen">
        <Navigation />

        <PageHero
          backgroundImage={heroImage}
          backgroundImageAlt="A reception table set with gold chargers, glassware and greenery in the trees at Rustic Retreat"
          title="Catering a Wedding at Rustic Retreat"
          subtitle="Bring any caterer or food truck, or cook for everyone yourselves. Here's what to plan for on an off-grid property."
        />

        <section className="section">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto grid gap-10 md:grid-cols-[3fr_2fr] items-start">
              <ScrollReveal>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">How Catering Works Here</h2>
                <p className="text-lg mb-6 text-muted-foreground">
                  Rustic Retreat has no in-house caterer, no mandatory vendors and no per-plate minimums. You hire the caterer you want, book a food truck, or feed everyone yourselves with help from family.
                </p>
                <p className="text-lg mb-6 text-muted-foreground">
                  Because every package runs three or five days, you're planning more than one dinner: a welcome meal on the first night, the wedding dinner, breakfasts, and maybe something late at night around the fire. You could hire a caterer for the wedding dinner and handle the other meals yourselves.
                </p>
                <h3 className="text-2xl font-semibold mb-4">Caterers Who Have Worked Here</h3>
                <p className="text-lg text-muted-foreground">
                  Laura Rose Catering and the Curbside by A Cappella food truck have both served weddings on the property. We're happy to share other vendors we've worked with and trust when you tour.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={100}>
                <figure>
                  <img
                    src={lauraRoseBuffet}
                    alt="A bride laughing beside a Laura Rose Catering buffet line at a Rustic Retreat wedding"
                    loading="lazy"
                    decoding="async"
                    className="w-full aspect-[3/4] object-cover rounded-3xl shadow-elegant"
                  />
                  <figcaption className="text-sm text-muted-foreground mt-3">
                    A Laura Rose Catering buffet at a wedding here.
                  </figcaption>
                </figure>
              </ScrollReveal>
            </div>
          </div>
        </section>

        <section className="section section-muted">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <ScrollReveal>
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">What Your Caterer Needs to Know</h2>
                <p className="text-lg text-muted-foreground text-center mb-12 max-w-3xl mx-auto">
                  Send these details to your caterer before they quote. They matter most for caterers used to working in a banquet hall.
                </p>
              </ScrollReveal>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {caterersNeedToKnow.map((item, idx) => (
                  <ScrollReveal key={item.title} delay={(idx % 3) * 100}>
                    <Card className="border-2 h-full">
                      <CardContent className="pt-6">
                        <item.icon className="w-8 h-8 text-secondary mb-3" />
                        <h3 className="font-semibold mb-2">{item.title}</h3>
                        <p className="text-sm text-muted-foreground">{item.text}</p>
                      </CardContent>
                    </Card>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <ScrollReveal>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Questions to Ask a Caterer</h2>
                <ul className="space-y-3 text-lg text-muted-foreground list-disc pl-6 mb-12">
                  {questionsToAsk.map((question) => (
                    <li key={question}>{question}</li>
                  ))}
                </ul>

                <h2 className="text-3xl md:text-4xl font-bold mb-6">Feeding Everyone Yourselves</h2>
                <p className="text-lg mb-6 text-muted-foreground">
                  Plenty of couples cook for part of the weekend. The newlywed cabin has cookware, a Keurig and a deck BBQ with propane included, and coolers cover the rest. The firewood shed is stocked for the whole stay, so hot dogs and s'mores at the fire pit take no planning at all.
                </p>
                <blockquote className="border-l-2 border-secondary pl-4 italic text-muted-foreground mb-12">
                  "Roasting hotdogs and smores, camping with family and friends added an extra layer of joy to our wedding."
                  <footer className="mt-2 text-sm not-italic">Tabitha, Facebook review</footer>
                </blockquote>

                <h2 className="text-3xl md:text-4xl font-bold mb-6">The Bar</h2>
                <p className="text-lg text-muted-foreground">
                  Bring your own alcohol, with no corkage fees and no drink minimums. You can stock self-serve coolers, set up a DIY bar with your own cocktails, or hire a licensed bar service. Alberta requires an AGLC Special Event Licence in the host's name whenever alcohol is served, and we'll tell you what to apply for and when. Since most guests camp a short walk away, nobody has to drive home.
                </p>
              </ScrollReveal>
            </div>
          </div>
        </section>

        <GuideFaq title="Catering Questions" faqs={faqs} />

        <section className="section bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <ScrollReveal>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Come See the Property</h2>
              <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">
                Caterers plan better once they've seen where they'll park and serve, so ask us about bringing yours on your tour. Tours are by appointment. Call (780) 210-6252 or send us a note.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link to="/contact">
                  <Button size="lg" variant="secondary" className="rounded-full px-8">Book a Tour</Button>
                </Link>
                <Link to="/diy-wedding-venue-alberta">
                  <Button size="lg" variant="outline" className="rounded-full px-8 bg-transparent text-primary-foreground border-primary-foreground hover:bg-primary-foreground/10">DIY Weddings</Button>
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

export default WeddingCatering;
