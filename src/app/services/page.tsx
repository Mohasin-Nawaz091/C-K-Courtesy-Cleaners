import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services, business } from "@/lib/business";
import { ServiceCard } from "@/components/ServiceCard";
import { Callout } from "@/components/Callout";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { buildPageMetadata, buildWebPageSchema } from "@/lib/seo";

const title = "Dry Cleaning & Garment Care Services | South Surrey, BC";
const description =
  "Explore shirt cleaning, bridal & formal wear, coats & jackets, comforters & blankets, and stain treatment at C&K Courtesy Cleaners in South Surrey, Surrey & White Rock.";

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={buildWebPageSchema({ title, description, path: "/services" })}
      />
      <section className="page-hero page-hero-services">
        <div className="container page-hero-content">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Services", href: "/services" },
            ]}
          />
          <span className="eyebrow eyebrow-light">
            GARMENT &amp; TEXTILE CARE · SOUTH SURREY &amp; WHITE ROCK
          </span>
          <h1>
            Care for the things
            <br />
            you <em>wear and love.</em>
          </h1>
          <p>
            Explore water-based garment, laundry and household textile care at{" "}
            {business.name} on 152 Street in South Surrey.
          </p>
        </div>
      </section>
      <section className="section-pad">
        <div className="container">
          <SectionHeading
            eyebrow="OUR SERVICES"
            title="A little more attention for every item."
            description="Different fabrics and garments call for different considerations. Select a service category to learn how our wet-cleaning process handles your items, then contact our team to confirm current availability."
          />
          <div className="service-grid service-grid-full">
            {services.map((service, i) => (
              <ServiceCard key={service.slug} service={service} index={i} />
            ))}
          </div>
          <div className="service-bottom">
            <p>
              Curious how water-based cleaning compares to traditional solvent
              cleaning?
            </p>
            <div className="visit-actions">
              <Link href="/wet-cleaning" className="button button-outline">
                How wet cleaning works{" "}
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
              <Link href="/guides" className="button button-dark">
                Read garment care guides{" "}
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <p className="editorial-note">
            Please contact {business.name} at{" "}
            <a href={`tel:${business.phoneLink}`} className="inline-text-link">
              {business.phoneDisplay}
            </a>{" "}
            or visit Windsor Square to confirm that a specific item or specialty
            fabric can be accepted.
          </p>
        </div>
      </section>
      <Callout />
    </>
  );
}
