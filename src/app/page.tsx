import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  Leaf,
  Droplets,
  HeartHandshake,
  MapPin,
  Phone,
  Star,
  BookOpen,
} from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { Callout } from "@/components/Callout";
import { JsonLd } from "@/components/JsonLd";
import { services, business, customerReviews } from "@/lib/business";
import { guides } from "@/lib/guides";
import { buildPageMetadata, buildWebPageSchema } from "@/lib/seo";

const homeTitle =
  "C&K Courtesy Cleaners | Dry Cleaning & Wet Cleaning in South Surrey, BC";
const homeDescription =
  "Looking for dry cleaning in South Surrey? C&K Courtesy Cleaners offers 100% water-based wet cleaning, shirt laundry, bridal wear, coats and comforter cleaning at Windsor Square, serving Surrey and White Rock.";

export const metadata: Metadata = buildPageMetadata({
  title: homeTitle,
  description: homeDescription,
  path: "/",
});

export default function HomePage() {
  const featuredReviews = customerReviews.slice(0, 3);
  const featuredGuides = guides.slice(0, 3);

  return (
    <>
      <JsonLd
        data={buildWebPageSchema({
          title: homeTitle,
          description: homeDescription,
          path: "/",
        })}
      />
      <section className="hero">
        <div className="hero-photo">
          <Image
            src={business.heroImage}
            alt={business.heroImageAlt}
            fill
            priority
            sizes="100vw"
            className="hero-photo-img"
          />
        </div>
        <div className="hero-shade" />
        <div className="container hero-content">
          <span className="eyebrow eyebrow-light">
            C&amp;K COURTESY CLEANERS · WINDSOR SQUARE, SOUTH SURREY
          </span>
          <h1>
            Professional Dry Cleaning &amp;
            <br />
            <em>Wet Cleaning</em> in South Surrey.
          </h1>
          <p>
            A fresher, water-based alternative to solvent dry cleaning for
            everyday shirts, coats, formal wear and household textiles—serving
            South Surrey, Surrey and White Rock from 152 Street.
          </p>
          <div className="hero-actions">
            <Link href="/services" className="button button-light">
              Explore our services <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <Link href="/contact" className="text-link text-link-light">
              Visit our South Surrey store{" "}
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <div className="hero-bottom">
            <span>GARMENT CARE, CONSIDERED · SURREY &amp; WHITE ROCK, BC.</span>
          </div>
        </div>
      </section>

      <section className="intro-section section-pad" id="intro">
        <div className="container intro-grid">
          <div className="intro-label">
            <span className="eyebrow">A DIFFERENT KIND OF CLEAN</span>
            <span className="vertical-rule" />
          </div>
          <div className="intro-copy">
            <h2>
              Care that starts with a <em>closer look.</em>
            </h2>
            <p className="lead">
              The right care helps the garments you love stay part of your
              everyday. At C&amp;K Courtesy Cleaners in South Surrey,
              professional wet cleaning replaces harsh dry-cleaning solvents
              with carefully controlled water-based care.
            </p>
            <Link href="/wet-cleaning" className="underlined-link">
              Discover professional wet cleaning{" "}
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="intro-aside">
            <Droplets size={27} aria-hidden="true" />
            <p>
              Water-based cleaning, biodegradable products and carefully
              controlled processes for delicate fabrics.
            </p>
          </div>
        </div>
      </section>

      <section className="services-section section-pad">
        <div className="container">
          <div className="section-topline">
            <span className="eyebrow">WHAT WE CARE FOR</span>
            <Link href="/services" className="underlined-link">
              View all services <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <SectionHeading
            eyebrow=""
            title="Care for the pieces that make a day."
            description="From everyday shirt laundry and winter coats to formal gowns, comforters and targeted stain care, explore the services we offer in South Surrey and White Rock."
          />
          <div className="service-grid">
            {services.slice(0, 3).map((service, i) => (
              <ServiceCard key={service.slug} service={service} index={i} />
            ))}
          </div>
          <div className="service-quick-links">
            <span>Also ask us about:</span>
            {services.slice(3).map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="underlined-link"
              >
                {service.title} <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            ))}
          </div>
          <div className="service-bottom">
            <p>
              Have a delicate garment or household quilt in mind? Ask our team
              before dropping it off.
            </p>
            <Link href="/contact" className="button button-outline">
              Talk to our team <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="wet-feature">
        <div className="wet-feature-image">
          <Image
            src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1400&q=85"
            alt="Crisp white shirts finished with water-based wet cleaning in South Surrey"
            fill
            sizes="(max-width: 900px) 100vw, 50vw"
            className="cover-image"
          />
        </div>
        <div className="wet-feature-copy">
          <span className="eyebrow">THE WET CLEANING DIFFERENCE</span>
          <h2>
            Less about a label.
            <br />
            <em>More about the care.</em>
          </h2>
          <p>
            Professional wet cleaning uses water, specialized biodegradable
            detergents and controlled processes rather than conventional dry
            cleaning solvents. Each garment is still checked individually for
            fabric, construction and care instructions.
          </p>
          <Link href="/wet-cleaning" className="underlined-link">
            Learn how wet cleaning works{" "}
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          <div className="wet-stats">
            <div>
              <Droplets aria-hidden="true" />
              <strong>Water-based</strong>
              <span>Cleaning process</span>
            </div>
            <div>
              <Leaf aria-hidden="true" />
              <strong>Considered</strong>
              <span>Garment care approach</span>
            </div>
          </div>
        </div>
      </section>

      <section className="values-section section-pad">
        <div className="container">
          <SectionHeading
            eyebrow="WHY C&K"
            title="Thoughtful at every step."
            description="A good garment-care experience in South Surrey is built on clear communication, careful fabric assessment and attention to detail."
            align="center"
          />
          <div className="values-grid">
            <article>
              <span className="value-icon">
                <HeartHandshake aria-hidden="true" />
              </span>
              <span className="eyebrow">01 / PERSONAL</span>
              <h3>Care begins with listening.</h3>
              <p>
                Tell us about the item and what matters to you. Garments vary in
                weave and construction, and their care should be considered
                individually.
              </p>
            </article>
            <article>
              <span className="value-icon">
                <Droplets aria-hidden="true" />
              </span>
              <span className="eyebrow">02 / SPECIALIZED</span>
              <h3>A wet-cleaning focus.</h3>
              <p>
                Wet cleaning is central to C&amp;K&apos;s approach, using water
                and purpose-designed products in a controlled process for
                delicate clothing and bedding.
              </p>
            </article>
            <article>
              <span className="value-icon">
                <Leaf aria-hidden="true" />
              </span>
              <span className="eyebrow">03 / CONSCIOUS</span>
              <h3>A considered approach.</h3>
              <p>
                We believe garment care should take the fabric, the wearer and
                the wider South Surrey community into account.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="story-section">
        <div className="story-image">
          <Image
            src="https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=1400&q=85"
            alt="Organized wardrobe of garments cared for by C&K Courtesy Cleaners"
            fill
            sizes="(max-width: 900px) 100vw, 50vw"
            className="cover-image"
          />
        </div>
        <div className="story-copy">
          <span className="eyebrow">A LOCAL STORY</span>
          <h2>
            Rooted in South Surrey.
            <br />
            <em>Looking forward.</em>
          </h2>
          <p>
            C&amp;K Courtesy Cleaners has served South Surrey and neighbouring
            White Rock since 1990. In 2003, the business transitioned to 100%
            water-based wet cleaning—a defining part of how we care for
            clothing today.
          </p>
          <Link href="/about" className="underlined-link">
            Get to know C&amp;K Courtesy Cleaners{" "}
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="section-pad soft-section">
        <div className="container">
          <div className="section-topline">
            <span className="eyebrow">COMMUNITY &amp; GUIDANCE</span>
            <Link href="/reviews" className="underlined-link">
              Read customer reviews{" "}
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <SectionHeading
            eyebrow=""
            title="Heard from South Surrey &amp; White Rock."
            description="Neighbours across the Semiahmoo Peninsula share what they notice about water-based garment care, plus practical guides to help look after clothing between visits."
          />
          <div className="reviews-grid home-reviews-grid">
            {featuredReviews.map((review) => (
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
                        fill="currentColor"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="review-service-tag">{review.service}</span>
                </div>
                <blockquote className="review-quote">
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

          <div className="home-guides-block">
            <div className="section-topline">
              <span className="eyebrow">GARMENT CARE GUIDES</span>
              <Link href="/guides" className="underlined-link">
                Browse all guides{" "}
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
            <div className="guides-strip">
              {featuredGuides.map((guide) => (
                <Link
                  key={guide.slug}
                  href={`/guides/${guide.slug}`}
                  className="guide-mini-card"
                >
                  <span className="eyebrow">
                    <BookOpen size={13} aria-hidden="true" /> {guide.readTime}
                  </span>
                  <h3>{guide.title}</h3>
                  <p>{guide.excerpt}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="visit-section section-pad">
        <div className="container visit-grid">
          <div>
            <span className="eyebrow">COME SAY HELLO</span>
            <h2>
              We&apos;re here for your
              <br />
              <em>garment-care questions.</em>
            </h2>
            <p>
              Visit {business.name} at {business.shoppingCentre} in South
              Surrey, serving Surrey, White Rock, Ocean Park, Crescent Beach,
              Morgan Creek and Grandview Heights.
            </p>
            <p className="visit-hours-summary">
              <strong>Hours:</strong> Mon–Fri 8:00 AM – 6:00 PM · Sat 10:00 AM
              – 2:00 PM · {business.closedNote}
            </p>
            <div className="visit-actions">
              <a
                href={`tel:${business.phoneLink}`}
                className="button button-dark"
              >
                <Phone size={15} aria-hidden="true" /> {business.phoneDisplay}
              </a>
              <Link href="/contact" className="button button-outline">
                Contact &amp; location{" "}
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="visit-card">
            <span className="visit-pin">
              <MapPin aria-hidden="true" />
            </span>
            <span className="eyebrow">FIND C&amp;K</span>
            <h3>South Surrey, BC</h3>
            <p>{business.address}</p>
            <a
              href={business.googleMaps}
              target="_blank"
              rel="noreferrer"
              className="underlined-link"
            >
              Get directions on Google Maps{" "}
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
      <Callout />
    </>
  );
}
