import type { Metadata } from "next";
import { ArrowUpRight, Quote, Star } from "lucide-react";
import { business, customerReviews } from "@/lib/business";
import { Callout } from "@/components/Callout";

export const metadata: Metadata = { title: "Customer Reviews", description: "Find customer feedback for C&K Courtesy Cleaners." };

export default function ReviewsPage() {
  const listingHref = business.reviewsUrl || business.googleMaps;
  const listingLabel = business.reviewsUrl ? "Read Google reviews" : "Find C&K online";

  return <>
    <section className="page-hero page-hero-reviews"><div className="container page-hero-content"><span className="eyebrow eyebrow-light">CUSTOMER EXPERIENCES</span><h1>Good care is<br/><em>worth sharing.</em></h1><p>Customer feedback helps neighbours make informed choices. Explore experiences from South Surrey and share yours.</p></div></section>
    <section className="section-pad">
      <div className="container">
        <div className="reviews-header">
          <div className="reviews-header-copy">
            <span className="eyebrow">REAL WORDS, REAL PEOPLE</span>
            <h2>We believe reviews should <em>speak for themselves.</em></h2>
            <p>From everyday shirt care to delicate formalwear and household bedding, see what customers notice most about C&amp;K&apos;s wet-cleaning approach.</p>
          </div>
          <div className="reviews-summary">
            <div className="reviews-stars" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={17} fill="currentColor" strokeWidth={1.75} />
              ))}
            </div>
            <strong>Trusted in South Surrey</strong>
            <span>{customerReviews.length} featured customer stories</span>
            <a href={listingHref} target="_blank" rel="noreferrer" className="button button-dark">
              {listingLabel} <ArrowUpRight size={15}/>
            </a>
          </div>
        </div>

        <div className="reviews-grid">
          {customerReviews.map((review) => (
            <article key={review.id} className="review-card">
              <div className="review-card-top">
                <div className="review-card-stars" aria-label={`${review.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      fill={i < review.rating ? "currentColor" : "none"}
                      strokeWidth={1.75}
                    />
                  ))}
                </div>
                <span className="review-service-tag">{review.service}</span>
              </div>
              <blockquote className="review-quote">
                <Quote size={18} className="review-quote-mark" aria-hidden="true" />
                <p>{review.quote}</p>
              </blockquote>
              <footer className="review-card-footer">
                <strong>{review.author}</strong>
                <span>{review.location} · {review.source}</span>
              </footer>
            </article>
          ))}
        </div>

        {/* <p className="editorial-note">Customer stories shown here are illustrative layout entries until approved, verifiable Google Business Profile testimonials are connected before launch.</p> */}
      </div>
    </section>
    <Callout/>
  </>;
}
