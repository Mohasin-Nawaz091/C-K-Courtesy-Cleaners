import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MapPin, Phone, Mail, Clock } from "lucide-react";
import { business } from "@/lib/business";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { buildPageMetadata, buildWebPageSchema } from "@/lib/seo";

const title = "Contact & Location | Windsor Square, South Surrey, BC";
const description =
  "Visit C&K Courtesy Cleaners at Unit 139, 1959 152 Street in Windsor Square, South Surrey, BC V4A 9E3. Call 604-538-8231 for wet cleaning, shirt care and garment questions.";

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={buildWebPageSchema({ title, description, path: "/contact" })}
      />
      <section className="page-hero page-hero-contact">
        <div className="container page-hero-content">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Contact", href: "/contact" },
            ]}
          />
          <span className="eyebrow eyebrow-light">
            WE&apos;D BE HAPPY TO HELP · SOUTH SURREY, BC
          </span>
          <h1>
            Let&apos;s talk about
            <br />
            <em>what you need.</em>
          </h1>
          <p>
            Questions about a garment, wet cleaning suitability or a visit to
            our 152 Street store? Get in touch with {business.name}.
          </p>
        </div>
      </section>
      <section className="section-pad">
        <div className="container contact-grid">
          <div>
            <span className="eyebrow">CONTACT DETAILS</span>
            <h2>Find your way to C&amp;K.</h2>
            <div className="contact-details">
              <a href={`tel:${business.phoneLink}`}>
                <span>
                  <Phone aria-hidden="true" />
                </span>
                <div>
                  <small>CALL US</small>
                  <strong>{business.phoneDisplay}</strong>
                </div>
                <ArrowUpRight aria-hidden="true" />
              </a>
              <a href={`mailto:${business.email}`}>
                <span>
                  <Mail aria-hidden="true" />
                </span>
                <div>
                  <small>EMAIL</small>
                  <strong>{business.email}</strong>
                </div>
                <ArrowUpRight aria-hidden="true" />
              </a>
              <a href={business.googleMaps} target="_blank" rel="noreferrer">
                <span>
                  <MapPin aria-hidden="true" />
                </span>
                <div>
                  <small>VISIT US · {business.shoppingCentre.toUpperCase()}</small>
                  <strong>{business.address}</strong>
                </div>
                <ArrowUpRight aria-hidden="true" />
              </a>
              <div className="hours-note">
                <span>
                  <Clock aria-hidden="true" />
                </span>
                <div>
                  <small>OPENING HOURS</small>
                  <strong>
                    {business.hours[0].label}: {business.hours[0].display}
                    <br />
                    {business.hours[1].label}: {business.hours[1].display}
                  </strong>
                  <p>{business.closedNote}.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-wrap">
            <span className="eyebrow">AREA SERVED &amp; VISITING NOTES</span>
            <h3>Serving South Surrey &amp; White Rock</h3>
            <p className="contact-info-copy">
              {business.name} is conveniently located in{" "}
              {business.shoppingCentre} along 152 Street, with easy parking for
              drop-offs and pickups across the Semiahmoo Peninsula.
            </p>
            <ul className="check-list">
              <li>South Surrey, Sunnyside &amp; Morgan Creek</li>
              <li>White Rock, Crescent Beach &amp; Ocean Park</li>
              <li>Grandview Heights &amp; greater Surrey, BC</li>
            </ul>
            <p className="contact-info-copy">
              Before bringing in wedding gowns, leather-trimmed outerwear or
              antique quilts, feel free to call{" "}
              <a href={`tel:${business.phoneLink}`} className="inline-text-link">
                {business.phoneDisplay}
              </a>{" "}
              or browse our{" "}
              <Link href="/services" className="inline-text-link">
                service overview
              </Link>{" "}
              and{" "}
              <Link href="/wet-cleaning" className="inline-text-link">
                wet cleaning FAQ
              </Link>
              .
            </p>
            {/* <ContactForm /> */}
          </div>
        </div>
      </section>
      <section className="map-section">
        <iframe
          title="Map showing C&K Courtesy Cleaners in Windsor Square, South Surrey"
          src={business.googleMapsEmbed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
        <div className="map-caption">
          <MapPin aria-hidden="true" />
          <div>
            <strong>{business.name}</strong>
            <span>{business.address}</span>
          </div>
          <a href={business.googleMaps} target="_blank" rel="noreferrer">
            Directions <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </section>
    </>
  );
}
