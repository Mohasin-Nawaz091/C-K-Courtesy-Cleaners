import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { guides } from "@/lib/guides";
import { business } from "@/lib/business";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { Callout } from "@/components/Callout";
import { SectionHeading } from "@/components/SectionHeading";
import { buildPageMetadata, buildWebPageSchema } from "@/lib/seo";

const title = "Garment Care Guides & Wet Cleaning Tips | South Surrey, BC";
const description =
  "Practical garment-care guides from C&K Courtesy Cleaners in South Surrey: wet cleaning vs. dry cleaning, silk and wool care, bridal prep, coats and comforter storage.";

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path: "/guides",
});

export default function GuidesPage() {
  return (
    <>
      <JsonLd
        data={buildWebPageSchema({ title, description, path: "/guides" })}
      />
      <section className="page-hero page-hero-wet">
        <div className="container page-hero-content">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Care guides", href: "/guides" },
            ]}
          />
          <span className="eyebrow eyebrow-light">
            LOCAL GARMENT CARE GUIDANCE · SOUTH SURREY
          </span>
          <h1>
            Care notes for the
            <br />
            clothes you <em>keep.</em>
          </h1>
          <p>
            Straightforward answers on wet cleaning, delicate fibres, formal
            wear, coats and bedding from {business.name}.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <SectionHeading
            eyebrow="GARMENT CARE GUIDES"
            title="Helpful advice between visits."
            description="Explore local garment-care guides written for South Surrey and White Rock households, then speak with our team if you have a specific item to assess."
          />
          <div className="guides-grid">
            {guides.map((guide) => (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                className="guide-card"
              >
                <div className="guide-card-image">
                  <Image
                    src={guide.image}
                    alt={guide.imageAlt}
                    fill
                    sizes="(max-width: 620px) 100vw, (max-width: 900px) 50vw, 33vw"
                    className="cover-image"
                  />
                </div>
                <div className="guide-card-body">
                  <span className="eyebrow">
                    <BookOpen size={13} aria-hidden="true" /> {guide.readTime}
                  </span>
                  <h3>{guide.title}</h3>
                  <p>{guide.excerpt}</p>
                  <span className="underlined-link">
                    Read guide <ArrowUpRight size={14} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Callout />
    </>
  );
}
