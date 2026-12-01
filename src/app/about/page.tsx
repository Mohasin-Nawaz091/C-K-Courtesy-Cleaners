import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Leaf, Droplets } from "lucide-react";
import { Callout } from "@/components/Callout";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { buildPageMetadata, buildWebPageSchema } from "@/lib/seo";
import { business } from "@/lib/business";

const title = "About Us | South Surrey Wet Cleaners Since 1990";
const description =
  "Learn about C&K Courtesy Cleaners in South Surrey, BC—our local history since 1990, transition to 100% wet cleaning in 2003, and thoughtful garment care serving Surrey and White Rock.";

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={buildWebPageSchema({ title, description, path: "/about" })}
      />
      <section className="page-hero page-hero-about">
        <div className="container page-hero-content">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "About", href: "/about" },
            ]}
          />
          <span className="eyebrow eyebrow-light">A LOCAL GARMENT-CARE STORY</span>
          <h1>
            Care has always
            <br />
            been at the <em>centre.</em>
          </h1>
          <p>
            Serving South Surrey, White Rock and the Semiahmoo Peninsula from{" "}
            {business.shoppingCentre} with water-based garment care.
          </p>
        </div>
      </section>
      <section className="section-pad">
        <div className="container narrow-copy">
          <span className="eyebrow">ABOUT C&amp;K COURTESY CLEANERS</span>
          <h2>Built around a more considered way to care for clothes.</h2>
          <p className="lead">
            {business.name} is an established garment-care business in South
            Surrey, British Columbia, serving local households across Surrey,
            White Rock, Ocean Park, Crescent Beach and Morgan Creek.
          </p>
          <p>
            The business&apos;s local roots date back to 1990 at Windsor Square
            on 152 Street. In 2003, C&amp;K moved to a 100% wet-cleaning
            approach—replacing conventional dry-cleaning solvents with
            specialized water-based care that remains central to how we look
            after everyday shirts, formal wear, outerwear and household bedding.
          </p>
          <p>
            As the business continues under current management, our focus
            remains clear: listen to the customer, inspect every garment
            individually, and communicate honestly about care options.
          </p>
        </div>
      </section>
      <section className="history-band">
        <div className="container history-grid">
          <div>
            <span className="eyebrow eyebrow-light">A JOURNEY OVER TIME</span>
            <h2>
              Experience, with an eye on <em>what&apos;s next.</em>
            </h2>
          </div>
          <div className="timeline">
            <div>
              <strong>1990</strong>
              <p>
                C&amp;K Courtesy Cleaners opens in Windsor Square, South Surrey.
              </p>
            </div>
            <div>
              <strong>2003</strong>
              <p>
                C&amp;K transitions to 100% water-based professional wet
                cleaning.
              </p>
            </div>
            <div>
              <strong>Today</strong>
              <p>
                Continuing thoughtful garment care for South Surrey, Surrey and
                White Rock.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="section-pad">
        <div className="container about-values">
          <article>
            <Droplets aria-hidden="true" />
            <span className="eyebrow">OUR METHOD</span>
            <h3>Wet cleaning at the heart.</h3>
            <p>
              Water, specialized biodegradable products and carefully controlled
              equipment settings are central to{" "}
              <Link href="/wet-cleaning" className="inline-text-link">
                professional wet cleaning
              </Link>
              .
            </p>
          </article>
          <article>
            <Leaf aria-hidden="true" />
            <span className="eyebrow">OUR MINDSET</span>
            <h3>Care with consideration.</h3>
            <p>
              Every garment is different. Fabric, construction and care
              instructions all matter when choosing an appropriate{" "}
              <Link href="/services" className="inline-text-link">
                cleaning service
              </Link>
              .
            </p>
          </article>
        </div>
      </section>
      <section className="section-pad soft-section">
        <div className="container narrow-copy">
          <span className="eyebrow">A NOTE ON OUR STORY</span>
          <h2>Good information matters.</h2>
          <p>
            Ownership and management can evolve over time. This page highlights
            the documented milestones of C&amp;K Courtesy Cleaners and our
            ongoing water-based cleaning philosophy in South Surrey. Explore{" "}
            <Link href="/reviews" className="inline-text-link">
              customer reviews
            </Link>{" "}
            or read our{" "}
            <Link href="/guides" className="inline-text-link">
              garment care guides
            </Link>
            .
          </p>
          <Link href="/contact" className="underlined-link">
            Have a question? Contact us in South Surrey{" "}
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </section>
      <Callout />
    </>
  );
}
