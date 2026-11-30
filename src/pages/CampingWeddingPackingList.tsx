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
import { Tent, Shirt, Bug, Droplets, ShowerHead, BatteryCharging, Caravan, Ban, ClipboardList } from "lucide-react";

import heroImage from "@/assets/gallery/Images/extras-firepit-night.webp";

const guestList = [
  {
    icon: Tent,
    title: "Sleeping",
    items: [
      "Tent with a rain fly",
      "Sleeping bag rated for a cold night, plus an extra blanket",
      "Sleeping pad or air mattress (campsites have no power, so bring a battery pump or one that runs off your vehicle)",
      "Pillow",
    ],
  },
  {
    icon: Shirt,
    title: "Clothes and weather",
    items: [
      "A warm sweater or jacket for after sunset",
      "Rain jacket",
      "Shoes that handle grass, gravel and wood chips (block heels or flats for the ceremony)",
      "Sun hat and sunscreen",
    ],
  },
  {
    icon: Bug,
    title: "Bugs and comfort",
    items: [
      "Bug spray, and a Thermacell if you own one",
      "Camp chair",
      "Headlamp or flashlight, because country nights are dark",
    ],
  },
  {
    icon: Droplets,
    title: "Water and food",
    items: [
      "Refillable water bottle (the potable water supply on site is limited)",
      "Cooler with snacks and breakfast for your campsite",
      "Check with the couple which meals they're providing; there's no kitchen on site",
    ],
  },
  {
    icon: ShowerHead,
    title: "Wash house and toiletries",
    items: [
      "Towel and toiletries for the wash house (two shower stalls with on-demand hot water)",
      "Flip-flops or sandals for the shower",
      "Hand sanitizer for the outhouses",
    ],
  },
  {
    icon: BatteryCharging,
    title: "Phones and power",
    items: [
      "A charged power bank",
      "There's no WiFi, but cell signal is good in most areas",
    ],
  },
];

const leaveAtHome = [
  "Fireworks. Venue staff handle any fireworks, and guest fireworks aren't allowed.",
  "Firewood. The shed is stocked for the whole weekend, and nobody may cut or collect wood on the property.",
  "Loose confetti and glitter. Dried flowers or rice paper confetti are fine.",
  "ATVs, dirt bikes and other off-road vehicles (mobility devices are fine).",
  "Firearms and hunting gear.",
  "A drone, unless the couple has arranged it with us ahead of time.",
];

const hostList = [
  "An AGLC Special Event Licence in the host's name if you're serving alcohol.",
  "Drinking water for guests: bottled water or 5-gallon jugs with a dispenser.",
  "A food plan for every day guests are on the property, whether that's a caterer, a food truck or family cooking.",
  "Garbage bags. Waste goes in the black bins and food scraps in the white bins where they're provided.",
  "Thermacell repellers for the gazebo, and candles and batteries for the décor. Flameless candles are a good backup in case of a fire ban.",
  "Twine and zip ties for hanging décor, since nothing can be nailed, screwed or stapled.",
  "A rain plan for the ceremony: a party tent on standby, umbrellas, or moving the vows under the gazebo.",
  "A note to your vendors that the property runs on solar power and has no kitchen.",
  "The Site Rules & Guidelines, shared with your guests before the weekend.",
];

const faqs: GuideFaqItem[] = [
  {
    question: "What should guests wear to a camping wedding?",
    answer:
      "Whatever the couple asks for, with two adjustments: shoes that work on grass, gravel and wood chips, since thin heels sink, and a warm layer for after sunset. Alberta can get hot afternoons and cold nights in the same weekend.",
  },
  {
    question: "Is there power at the campsites?",
    answer:
      "No. The campsites have no electrical hookups or water connections, and the whole property runs on solar power. Bring a power bank for your phone. Generators are allowed, including onboard RV generators, but they have to be off by 10pm every night.",
  },
  {
    question: "Do guests need to bring drinking water?",
    answer:
      "There's potable water on site, but the supply is limited, so couples plan drinking water for their guests, usually bottled water or 5-gallon jugs. A refillable bottle at your tent saves trips.",
  },
  {
    question: "Can guests have a campfire?",
    answer:
      "Yes, in the designated fire pits, and the firewood shed is stocked for the whole weekend. No fires of any kind are allowed during a fire ban or fire advisory, so the couple will check the status before the event.",
  },
  {
    question: "What do RV owners need to know?",
    answer:
      "Only self-contained RVs can stay, since there are no hookups of any kind. No greywater or blackwater can be dumped anywhere on the property. Every package includes space for 8 RVs, and up to 15 fit on site.",
  },
  {
    question: "What if a guest doesn't want to camp?",
    answer:
      "There are Airbnbs 5 to 15 minutes away on Lac la Nonne and hotels about 15 minutes away in Barrhead and Onoway. RVezy.com also has rentals that are delivered and set up on the property.",
  },
];

const CampingWeddingPackingList = () => {
  return (
    <PageTransition>
      <SEO
        title="What to Bring to a Camping Wedding"
        description="A packing list for a camping wedding in Alberta: sleep gear, warm layers, bug spray, drinking water, what to leave at home, and what the couple should plan."
        path="/what-to-bring-camping-wedding"
        image={heroImage}
        keywords={["what to bring to a camping wedding", "camping wedding packing list", "what to wear to a camping wedding", "camping wedding guest tips", "camping wedding alberta"]}
      />
      <BreadcrumbSchema />
      <div className="min-h-screen">
        <Navigation />

        <PageHero
          backgroundImage={heroImage}
          backgroundImageAlt="Guests sitting around the campfire at night at Rustic Retreat"
          title="What to Bring to a Camping Wedding"
          subtitle="A packing list for guests, a planning list for the couple, and the few things to leave at home."
        />

        <section className="section">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <ScrollReveal>
                <p className="text-lg text-muted-foreground">
                  Rustic Retreat is an off-grid property about an hour northwest of Edmonton, near Lac La Nonne. Guests camp in tents and RVs with no hookups, the wedding season runs June to September, and a weekend can bring warm afternoons, a rain shower and a cold night. This list is written for weddings here, but most of it works for any camping wedding.
                </p>
              </ScrollReveal>
            </div>
          </div>
        </section>

        <section className="section section-muted">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <ScrollReveal>
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">For Guests: The Packing List</h2>
              </ScrollReveal>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {guestList.map((group, idx) => (
                  <ScrollReveal key={group.title} delay={(idx % 3) * 100}>
                    <Card className="border-2 h-full">
                      <CardContent className="pt-6">
                        <group.icon className="w-8 h-8 text-secondary mb-3" />
                        <h3 className="font-semibold mb-3">{group.title}</h3>
                        <ul className="space-y-2 text-sm text-muted-foreground list-disc pl-5">
                          {group.items.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </ScrollReveal>
                ))}
              </div>
              <ScrollReveal>
                <Card className="border-2 mt-6">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                      <Caravan className="w-8 h-8 text-secondary flex-shrink-0" />
                      <div>
                        <h3 className="font-semibold mb-2">Bringing an RV</h3>
                        <p className="text-sm text-muted-foreground">
                          Self-contained RVs only: there are no hookups of any kind, and no greywater or blackwater can be dumped on the property. Generators, including onboard ones, go off at 10pm. Pets are welcome if they're well behaved, but the couple needs to tell us ahead of time.
                        </p>
                      </div>
                    </div>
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
                <h2 className="text-3xl md:text-4xl font-bold mb-6 flex items-center gap-3">
                  <Ban className="w-8 h-8 text-secondary" />
                  Leave These at Home
                </h2>
                <ul className="space-y-3 text-lg text-muted-foreground list-disc pl-6">
                  {leaveAtHome.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </ScrollReveal>
            </div>
          </div>
        </section>

        <section className="section section-muted">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <ScrollReveal>
                <h2 className="text-3xl md:text-4xl font-bold mb-4 flex items-center gap-3">
                  <ClipboardList className="w-8 h-8 text-secondary" />
                  For the Couple: What to Plan Ahead
                </h2>
                <p className="text-lg text-muted-foreground mb-6">
                  As the hosts, you're responsible for a few things guests won't think to bring.
                </p>
                <ul className="space-y-3 text-muted-foreground list-disc pl-6">
                  {hostList.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="mt-6 text-muted-foreground">
                  Noise comes down to a level that's fair to sleeping guests and neighbours at 11pm, or midnight on the wedding night. The full rules are in the{" "}
                  <a href="/rustic-retreat-site-rules.html" target="_blank" rel="noopener noreferrer" className="text-secondary underline underline-offset-4">
                    Site Rules & Guidelines
                  </a>
                  .
                </p>
              </ScrollReveal>
            </div>
          </div>
        </section>

        <GuideFaq title="Camping Wedding Questions" faqs={faqs} className="section" />

        <section className="section bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <ScrollReveal>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Planning a Camping Wedding?</h2>
              <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">
                Overnight camping for up to 60 guests comes with every package. Come see the camping area and the fire pit on a tour.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link to="/camping-wedding">
                  <Button size="lg" variant="secondary" className="rounded-full px-8">Camping Weddings</Button>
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

export default CampingWeddingPackingList;
