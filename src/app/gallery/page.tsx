import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { photoPlaceholders, business } from "@/lib/business";
import { Gallery } from "@/components/Gallery";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { Callout } from "@/components/Callout";
import { buildPageMetadata, buildWebPageSchema } from "@/lib/seo";

const title = "Garment Care Gallery | South Surrey, BC";
const description =
  "Explore garment-care imagery representing shirts, delicate fabrics, bedding and wet cleaning care at C&K Courtesy Cleaners in South Surrey, BC.";

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <JsonLd
        data={buildWebPageSchema({ title, description, path: "/gallery" })}
      />
      <section className="page-hero page-hero-gallery">
        <div className="container page-hero-content">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Gallery", href: "/gallery" },
            ]}
          />
          <span className="eyebrow eyebrow-light">A CLOSER LOOK</span>
          <h1>
            Care in the <em>details.</em>
          </h1>
          <p>
            A visual introduction to garment care, fabrics and the clothing and
            textiles we look after at {business.name}.
          </p>
        </div>
      </section>
      <section className="section-pad">
        <div className="container">
          <div className="gallery-intro">
            <span className="eyebrow">THE GALLERY</span>
            <p>
              These are temporary illustrative images for the website design.
              Replace them with photography approved by C&amp;K before launch.{" "}
              <Link href="/services" className="inline-text-link">
                Explore our services
              </Link>{" "}
              or{" "}
              <Link href="/contact" className="inline-text-link">
                contact our store
              </Link>
              .
            </p>
          </div>
          <Gallery images={photoPlaceholders} />
        </div>
      </section>
      <Callout />
    </>
  );
}
