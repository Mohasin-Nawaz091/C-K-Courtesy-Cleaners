import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Quote, Star } from "lucide-react";
import { business, customerReviews } from "@/lib/business";
import { Callout } from "@/components/Callout";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { buildPageMetadata, buildWebPageSchema } from "@/lib/seo";

const title = "Customer Reviews | South Surrey & White Rock, BC";
const description =
  "Read customer experiences with C&K Courtesy Cleaners' wet cleaning, shirt care, formal wear and comforter cleaning in South Surrey, White Rock and Surrey, BC.";

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path: "/reviews",
});

export default function ReviewsPage() {
  const listingHref = business.reviewsUrl || business.googleMaps;
  const listingLabel = business.reviewsUrl
    ? "Read Google reviews"
    : "View C&K on Google Maps";

  return (
    <>
      <JsonLd
        data={buildWebPageSchema({ title, description, path: "/reviews" })}
      />
      <section className="page-hero page-hero-reviews">
        <div className="container page-hero-content">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Reviews", href: "/reviews" },
            ]}
          />
          <span className="eyebrow eyebrow-light">
            CUSTOMER EXPERIENCES · SOUTH SURREY &amp; WHITE ROCK
          </span>
          <h1>
            Good care is
            <br />
            <em>worth sharing.</em>
          </h1>
          <p>
            Customer feedback helps neighbours across South Surrey, White Rock
            and the Semiahmoo Peninsula make informed choices.
          </p>
        </div>
      </section>
      <section className="section-pad">
        <div className="container">
          <div className="reviews-header">
            <div className="reviews-header-copy">
              <span className="eyebrow">REAL WORDS, REAL PEOPLE</span>
              <h2>
                We believe reviews should <em>speak for themselves.</em>
              </h2>
              <p>
                From everyday{" "}
                <Link href="/services/shirt-cleaning" className="inline-text-link">
                  shirt care
                </Link>{" "}
                to delicate{" "}
                <Link
                  href="/services/bridal-formal-wear"
                  className="inline-text-link"
                >
                  formal wear
                </Link>{" "}
                and{" "}
                <Link
                  href="/services/household-textiles"
                  className="inline-text-link"
                >
                  household bedding
                </Link>
                , see what customers notice most about C&amp;K&apos;s
                wet-cleaning approach.
              </p>
            </div>
            <div className="reviews-summary">
              <div className="reviews-stars" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={17}
                    fill="currentColor"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                ))}
              </div>
              <strong>Trusted in South Surrey</strong>
              <span>{customerReviews.length} featured customer stories</span>
              <a
                href={listingHref}
                target="_blank"
                rel="noreferrer"
                className="button button-dark"
              >
                {listingLabel} <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="reviews-grid">
            {customerReviews.map((review) => (
              <article key={review.id} className="review-card">
                <div className="review-card-top">
                  <div
                    className="review-card-stars"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        fill={i < review.rating ? "currentColor" : "none"}
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="review-service-tag">{review.service}</span>
                </div>
                <blockquote className="review-quote">
                  <Quote
                    size={18}
                    className="review-quote-mark"
                    aria-hidden="true"
                  />
                  <p>{review.quote}</p>
                </blockquote>
                <footer className="review-card-footer">
                  <strong>{review.author}</strong>
                  <span>
                    {review.location} · {review.source}
                  </span>
                </footer>
              </article>
            ))}
          </div>

          <p className="editorial-note">
            To read or leave verified reviews directly on Google, visit{" "}
            <a
              href={listingHref}
              target="_blank"
              rel="noreferrer"
              className="inline-text-link"
            >
              {business.name} on Google
            </a>
            . Customer stories shown above are awaiting final Google Business
            Profile source link verification before launch.
          </p>
        </div>
      </section>
      <Callout />
    </>
  );
}
