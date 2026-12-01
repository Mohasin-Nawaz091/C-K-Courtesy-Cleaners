import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, MapPin, Phone } from "lucide-react";
import { services, business } from "@/lib/business";
import { Callout } from "@/components/Callout";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import {
  buildPageMetadata,
  buildServiceSchema,
  buildFaqSchema,
  buildWebPageSchema,
} from "@/lib/seo";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return buildPageMetadata({
    title: service.seoTitle,
    description: service.seoDescription,
    path: `/services/${service.slug}`,
    image: service.image,
  });
}

export default async function ServiceDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const relatedServices = services.filter((s) =>
    service.relatedSlugs.includes(s.slug)
  );
  const servicePath = `/services/${service.slug}`;

  return (
    <>
      <JsonLd
        data={[
          buildWebPageSchema({
            title: service.seoTitle,
            description: service.seoDescription,
            path: servicePath,
          }),
          buildServiceSchema({
            name: service.title,
            description: service.seoDescription,
            path: servicePath,
            image: service.image,
          }),
          buildFaqSchema(service.faqs),
        ]}
      />
      <section className="detail-hero">
        <div className="detail-hero-image">
          <Image
            src={service.image}
            alt={service.imageAlt}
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
              { name: "Services", href: "/services" },
              { name: service.title, href: servicePath },
            ]}
          />
          <Link href="/services" className="back-link">
            <ArrowLeft size={15} aria-hidden="true" /> All services
          </Link>
          <span className="eyebrow eyebrow-light">
            {service.eyebrow} · SOUTH SURREY, BC
          </span>
          <h1>
            {service.title}
            <em>.</em>
          </h1>
          <p>{service.description}</p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container detail-grid">
          <div>
            <span className="eyebrow">A THOUGHTFUL FIRST STEP</span>
            <h2>Start with the garment.</h2>
            <p className="detail-local-context">{service.localContext}</p>
            <div className="detail-contact-box">
              <p>
                <MapPin size={15} aria-hidden="true" /> {business.address}
              </p>
              <a href={`tel:${business.phoneLink}`}>
                <Phone size={15} aria-hidden="true" /> {business.phoneDisplay}
              </a>
            </div>
          </div>
          <div className="detail-body">
            <p className="lead">{service.details}</p>

            <h3>Items to ask us about</h3>
            <ul className="check-list">
              {service.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h3>Fabric &amp; garment-care notes</h3>
            <p>{service.careGuidance}</p>

            <h3>How our process works</h3>
            <p>{service.processNote}</p>

            <p className="editorial-note">
              Please contact {business.name} to confirm current service
              availability and whether your specific item can be accepted.
              Cleaning suitability depends on fabric, construction and care
              instructions. Learn more about{" "}
              <Link href="/wet-cleaning" className="inline-text-link">
                professional wet cleaning
              </Link>
              .
            </p>
            <div className="visit-actions">
              <Link href="/contact" className="button button-dark">
                Ask about this service{" "}
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
              <a
                href={`tel:${business.phoneLink}`}
                className="button button-outline"
              >
                <Phone size={15} aria-hidden="true" /> Call{" "}
                {business.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad soft-section">
        <div className="container faq-layout">
          <div>
            <span className="eyebrow">COMMON QUESTIONS</span>
            <h2>
              Before you <em>bring it in.</em>
            </h2>
            <p>
              Answers to common questions about {service.title.toLowerCase()} at{" "}
              {business.name} in South Surrey.
            </p>
            <Link href="/contact" className="underlined-link">
              Contact our team <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <div className="faq-list">
            {service.faqs.map((faq) => (
              <details key={faq.question}>
                <summary>
                  {faq.question}
                  <span>+</span>
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <div className="section-topline">
            <span className="eyebrow">RELATED SERVICES</span>
            <Link href="/services" className="underlined-link">
              Explore all services{" "}
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <div className="related-services-grid">
            {relatedServices.map((rel) => (
              <Link
                key={rel.slug}
                href={`/services/${rel.slug}`}
                className="related-service-card"
              >
                <span className="eyebrow">{rel.eyebrow}</span>
                <h3>{rel.title}</h3>
                <p>{rel.description}</p>
                <span className="underlined-link">
                  View service <ArrowUpRight size={14} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Callout />
    </>
  );
}
