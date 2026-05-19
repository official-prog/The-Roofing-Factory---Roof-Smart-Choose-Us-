import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { Services } from "@/components/site/Services";
import { BeforeAfter } from "@/components/site/BeforeAfter";
import { Testimonials } from "@/components/site/Testimonials";
import { Story } from "@/components/site/Story";
import { ServiceArea } from "@/components/site/ServiceArea";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Unger Roofing Winnipeg | Residential & Commercial Roofers" },
      { name: "description", content: "Winnipeg's craft-focused roofing company. Residential shingle, commercial flat roofs, emergency repairs. Free quotes. 204-233-0002." },
      { property: "og:title", content: "Unger Roofing Winnipeg | Cinematic Craftsmanship" },
      { property: "og:description", content: "Roofs built to outlast the prairie sky. Residential & commercial roofing across Winnipeg since 1998." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "RoofingContractor",
        name: "Unger Roofing Winnipeg Ltd.",
        telephone: "+1-204-233-0002",
        email: "info@ungerroofing.ca",
        address: {
          "@type": "PostalAddress",
          streetAddress: "59 Speers Rd",
          addressLocality: "Winnipeg",
          addressRegion: "MB",
          postalCode: "R2J 1M4",
          addressCountry: "CA",
        },
        areaServed: "Winnipeg, Manitoba",
        openingHours: "Mo-Fr 07:00-17:00",
      }),
    }],
  }),
});

function Index() {
  return (
    <main className="bg-background text-foreground antialiased">
      <Nav />
      <Hero />
      <Services />
      <BeforeAfter />
      <Testimonials />
      <Story />
      <ServiceArea />
      <Contact />
      <Footer />
    </main>
  );
}
