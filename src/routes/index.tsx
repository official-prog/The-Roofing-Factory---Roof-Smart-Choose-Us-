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
      { title: "The Roofing Factory Orlando | Roof Smart, Choose Us" },
      { name: "description", content: "Orlando's trusted roofing company. Residential & commercial roofing, storm damage repair, and insurance claims across Central Florida. Call 407-923-4523 for a free inspection." },
      { property: "og:title", content: "The Roofing Factory | Roof Smart, Choose Us" },
      { property: "og:description", content: "Hurricane-grade roofing, storm damage specialists, and commercial roofing across Central Florida. Free inspections. 407-923-4523." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "RoofingContractor",
        name: "The Roofing Factory",
        alternateName: "The Roofing Factory — Roof Smart, Choose Us",
        telephone: "+1-407-923-4523",
        email: "gggh1010@hotmail.com",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Orlando",
          addressRegion: "FL",
          postalCode: "32807",
          addressCountry: "US",
        },
        areaServed: "Central Florida, Orlando, Kissimmee, Sanford, Winter Park, Altamonte Springs",
        openingHours: "Mo-Sa 07:00-18:00",
        sameAs: [
          "https://www.facebook.com/GabrielGGH10/",
          "https://www.instagram.com/theroofingfactoryfl/",
        ],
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
