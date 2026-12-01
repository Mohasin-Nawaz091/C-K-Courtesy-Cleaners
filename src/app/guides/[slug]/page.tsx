import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Phone } from "lucide-react";
import { guides } from "@/lib/guides";
import { services, business } from "@/lib/business";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { Callout } from "@/components/Callout";
import {
  buildPageMetadata,
  buildArticleSchema,
  buildWebPageSchema,
} from "@/lib/seo";

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = guides.find((g) => g.slug === slug);
  if (!guide) return {};
  return buildPageMetadata({
    title: guide.seoTitle,
    description: guide.seoDescription,
    path: `/guides/${guide.slug}`,
    image: guide.image,
    type: "article",
    publishedTime: guide.publishedAt,
    modifiedTime: guide.updatedAt,
  });
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = guides.find((g) => g.slug === slug);
  if (!guide) notFound();

  const guidePath = `/guides/${guide.slug}`;
  const relatedServices = services.filter((s) =>
    guide.relatedServiceSlugs.includes(s.slug)
  );
  const otherGuides = guides.filter((g) => g.slug !== guide.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={[
          buildWebPageSchema({
            title: guide.seoTitle,
            description: guide.seoDescription,
            path: guidePath,
          }),
          buildArticleSchema(guide),
        ]}
      />
      <section className="detail-hero">
        <div className="detail-hero-image">
          <Image
            src={guide.image}
            alt={guide.imageAlt}
            fill
            priority
            sizes="100vw"
            className="cover-image"
          />
        </div>
        <div className="detail-hero-overlay" />
        <div className="container detail-hero-content">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Care guides", href: "/guides" },
              { name: guide.title, href: guidePath },
            ]}
          />
          <Link href="/guides" className="back-link">
            <ArrowLeft size={15} aria-hidden="true" /> All care guides
          </Link>
          <span className="eyebrow eyebrow-light">
            {guide.eyebrow} · {guide.readTime.toUpperCase()}
          </span>
          <h1 className="guide-hero-title">{guide.title}</h1>
        </div>
      </section>

      <article className="section-pad">
        <div className="container detail-grid">
          <div>
            <span className="eyebrow">C&amp;K SOUTH SURREY</span>
            <h2>Practical garment advice.</h2>
            <p className="detail-local-context">
              Published by {business.name} in Windsor Square, South Surrey,
              serving Surrey and White Rock, BC.
            </p>
            <div className="detail-contact-box">
              <p>Need advice on a specific piece?</p>
              <a href={`tel:${business.phoneLink}`}>
                <Phone size={15} aria-hidden="true" /> {business.phoneDisplay}
              </a>
            </div>
          </div>
          <div className="detail-body guide-article">
            <p className="lead">{guide.excerpt}</p>

            {guide.sections.map((section) => (
              <section key={section.heading} className="guide-section">
                <h2>{section.heading}</h2>
                {section.paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
                {section.bullets && (
                  <ul className="check-list">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <h3>Related services at C&amp;K Courtesy Cleaners</h3>
            <div className="guide-service-links">
              {relatedServices.map((srv) => (
                <Link
                  key={srv.slug}
                  href={`/services/${srv.slug}`}
                  className="button button-outline"
                >
                  {srv.title} <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              ))}
              <Link href="/wet-cleaning" className="button button-dark">
                How wet cleaning works{" "}
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </article>

      <section className="section-pad soft-section">
        <div className="container">
          <div className="section-topline">
            <span className="eyebrow">MORE CARE GUIDES</span>
            <Link href="/guides" className="underlined-link">
              View all guides <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <div className="guides-strip">
            {otherGuides.map((item) => (
              <Link
                key={item.slug}
                href={`/guides/${item.slug}`}
                className="guide-mini-card"
              >
                <span className="eyebrow">{item.readTime}</span>
                <h3>{item.title}</h3>
                <p>{item.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Callout />
    </>
  );
}
