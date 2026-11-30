import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import content from "@/data/site-content.json";
import BrandMark from "@/components/BrandMark";

const FacebookIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
    <path d="M22 12a10 10 0 1 0-11.56 9.87v-6.99H8.08V12h2.36V9.8c0-2.33 1.39-3.62 3.52-3.62 1.02 0 2.09.18 2.09.18v2.3h-1.18c-1.16 0-1.52.72-1.52 1.46V12h2.59l-.41 2.88h-2.18v6.99A10 10 0 0 0 22 12z" />
  </svg>
);

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="logo inline-flex items-center gap-2 text-xl font-bold font-serif" style={{ color: "var(--brandText)" }}>
                <BrandMark className="brand-mark shrink-0 h-8 md:h-10" />
                <span>Rustic Retreat</span>
              </div>
            </div>
            <p className="text-primary-foreground/80 text-sm">
              {content.footer.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/venue" className="hover:text-secondary transition-colors">
                  The Venue
                </Link>
              </li>
              <li>
                <Link to="/packages" className="hover:text-secondary transition-colors">
                  Packages
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-secondary transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/camping-wedding" className="hover:text-secondary transition-colors">
                  Camping Weddings
                </Link>
              </li>
              <li>
                <Link to="/forest-wedding-venue-edmonton" className="hover:text-secondary transition-colors">
                  Forest Weddings
                </Link>
              </li>
              <li>
                <Link to="/diy-wedding-venue-alberta" className="hover:text-secondary transition-colors">
                  DIY Weddings
                </Link>
              </li>
              <li>
                <Link to="/elopements" className="hover:text-secondary transition-colors">
                  Elopements
                </Link>
              </li>
              <li>
                <Link to="/faqs" className="hover:text-secondary transition-colors">
                  FAQs
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-secondary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-secondary transition-colors">
                  Schedule a Visit
                </Link>
              </li>
              <li>
                <a
                  href="/rustic-retreat-site-rules.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-secondary transition-colors"
                >
                  Rules & Guidelines
                </a>
              </li>
            </ul>
          </div>

          {/* Planning Guides */}
          <div>
            <h4 className="font-semibold mb-4">Planning Guides</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/wedding-cost-alberta" className="hover:text-secondary transition-colors">
                  Wedding Costs in Alberta
                </Link>
              </li>
              <li>
                <Link to="/wedding-catering-lac-ste-anne-county" className="hover:text-secondary transition-colors">
                  Wedding Catering
                </Link>
              </li>
              <li>
                <Link to="/what-to-bring-camping-wedding" className="hover:text-secondary transition-colors">
                  What to Bring to a Camping Wedding
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={content.sitewide.location.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Get directions to Rustic Retreat, 99 km NW of Edmonton, near Lac La Nonne, Alberta (opens Google Maps in a new tab)"
                  className="flex items-start gap-2 hover:text-secondary transition-colors text-primary-foreground/80"
                >
                  <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" aria-hidden="true" />
                  <span>{content.sitewide.location.displayShort}</span>
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <a href={`sms:+1${content.sitewide.phone.replace(/\D/g, '')}`} aria-label="Text Rustic Retreat" className="hover:text-secondary transition-colors text-primary-foreground/80">
                  <MessageCircle className="w-4 h-4 flex-shrink-0" />
                </a>
                <a href={`tel:+1${content.sitewide.phone.replace(/\D/g, '')}`} className="hover:text-secondary transition-colors text-primary-foreground/80">
                  {content.sitewide.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <a href={`mailto:${content.sitewide.email}`} className="hover:text-secondary transition-colors text-primary-foreground/80">
                  {content.sitewide.email}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <FacebookIcon className="w-4 h-4 flex-shrink-0" />
                <a
                  href="https://www.facebook.com/share/1J4ztXhiSk/?mibextid=wwXIfr"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-secondary transition-colors text-primary-foreground/80"
                >
                  Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-sm text-primary-foreground/60">
          <p>&copy; {new Date().getFullYear()} {content.footer.copyright}</p>
          <p className="mt-2">
            <Link to="/privacy" className="hover:text-secondary transition-colors">
              Privacy Policy
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
