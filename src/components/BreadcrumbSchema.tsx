import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";

interface BreadcrumbItem {
  name: string;
  path: string;
}

const BreadcrumbSchema = () => {
  const location = useLocation();

  const pathMap: Record<string, string> = {
    '/': 'Home',
    '/venue': 'The Venue',
    '/packages': 'Packages & Pricing',
    '/gallery': 'Gallery',
    '/about': 'About',
    '/faqs': 'FAQs',
    '/contact': 'Contact',
    '/camping-wedding': 'Camping Weddings',
    '/forest-wedding-venue-edmonton': 'Forest Weddings',
    '/diy-wedding-venue-alberta': 'DIY Weddings',
    '/elopements': 'Elopements & Small Weddings',
    '/wedding-cost-alberta': 'Wedding Costs in Alberta',
    '/wedding-catering-lac-ste-anne-county': 'Wedding Catering',
    '/what-to-bring-camping-wedding': 'What to Bring to a Camping Wedding',
    '/privacy': 'Privacy Policy',
  };

  const getBreadcrumbs = (): BreadcrumbItem[] => {
    const breadcrumbs: BreadcrumbItem[] = [
      { name: 'Home', path: '/' }
    ];

    if (location.pathname !== '/') {
      breadcrumbs.push({
        name: pathMap[location.pathname] || 'Page',
        path: location.pathname
      });
    }

    return breadcrumbs;
  };

  const breadcrumbs = getBreadcrumbs();

  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: `https://www.rusticretreatalberta.ca${crumb.path}`
    }))
  };

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(schema)}
      </script>
    </Helmet>
  );
};

export default BreadcrumbSchema;
