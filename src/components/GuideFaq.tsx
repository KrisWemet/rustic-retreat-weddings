import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import ScrollReveal from "@/components/ScrollReveal";

export interface GuideFaqItem {
  question: string;
  answer: string;
}

interface GuideFaqProps {
  title: string;
  faqs: GuideFaqItem[];
  className?: string;
}

// Renders a question list and its FAQPage structured data, so search engines and AI tools can quote the answers.
const GuideFaq = ({ title, faqs, className = "section section-muted" }: GuideFaqProps) => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <section className={className}>
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Helmet>
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-bold mb-8">{title}</h2>
          </ScrollReveal>
          <div className="space-y-6">
            {faqs.map((faq) => (
              <ScrollReveal key={faq.question}>
                <h3 className="text-xl font-semibold mb-2">{faq.question}</h3>
                <p className="text-muted-foreground">{faq.answer}</p>
              </ScrollReveal>
            ))}
          </div>
          <p className="mt-8">
            <Link to="/faqs" className="text-secondary underline underline-offset-4">
              More questions? Read all our FAQs.
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
};

export default GuideFaq;
