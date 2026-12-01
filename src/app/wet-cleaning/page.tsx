import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Droplets, Leaf, Shirt } from "lucide-react";
import { Callout } from "@/components/Callout";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import {
  buildPageMetadata,
  buildWebPageSchema,
  buildServiceSchema,
  buildFaqSchema,
} from "@/lib/seo";

const title = "Professional Wet Cleaning in South Surrey & Surrey, BC";
const description =
  "Learn how 100% water-based professional wet cleaning at C&K Courtesy Cleaners cares for delicate garments, shirts, wool, silk and bedding in South Surrey and White Rock.";

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path: "/wet-cleaning",
});

const faqs = [
  {
    question: "What is professional wet cleaning?",
    answer:
      "Professional wet cleaning is a garment-cleaning method that uses water, specialized biodegradable detergents, suitable equipment and controlled processes instead of traditional dry-cleaning solvents.",
  },
  {
    question: "Is wet cleaning the same as washing at home?",
    answer:
      "No. Professional wet cleaning uses purpose-designed computer-controlled equipment, measured conditioners and controlled drying and pressing. Garments still need to be assessed individually.",
  },
  {
    question: "Can every garment be wet cleaned?",
    answer:
      "No. Suitability depends on the fabric, construction, trims, dyes and care instructions. Ask our South Surrey team about your specific item before bringing it in.",
  },
  {
    question: "Does wet cleaning remove every stain?",
    answer:
      "No cleaning method can guarantee every stain will be removed. Results depend on the stain, fabric, age and any previous treatment.",
  },
];

export default function WetCleaningPage() {
  return (
    <>
      <JsonLd
        data={[
          buildWebPageSchema({ title, description, path: "/wet-cleaning" }),
          buildServiceSchema({
            name: "Professional Wet Cleaning",
            description,
            path: "/wet-cleaning",
          }),
          buildFaqSchema(faqs),
        ]}
      />
      <section className="page-hero page-hero-wet">
        <div className="container page-hero-content">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Wet cleaning", href: "/wet-cleaning" },
            ]}
          />
          <span className="eyebrow eyebrow-light">
            THE C&amp;K DIFFERENCE · SOUTH SURREY, BC
          </span>
          <h1>
            Water-based care.
            <br />
            <em>Considered in every detail.</em>
          </h1>
          <p>
            Discover professional wet cleaning and why it is central to
            C&amp;K Courtesy Cleaners&apos; garment-care approach in South
            Surrey and White Rock.
          </p>
        </div>
      </section>
      <section className="section-pad">
        <div className="container wet-intro-grid">
          <div>
            <span className="eyebrow">THE PROCESS</span>
            <h2>What does wet cleaning mean?</h2>
          </div>
          <div>
            <p className="lead">
              Professional wet cleaning uses water, specialized cleaning
              products and carefully controlled processes to clean garments
              without harsh petroleum or perc solvents.
            </p>
            <p>
              Rather than relying on conventional dry-cleaning chemicals, the
              process uses purpose-built equipment and settings designed for
              delicate clothing. The right approach depends on the item in front
              of you: its fabric, construction, trims and care label. Read our{" "}
              <Link
                href="/guides/wet-cleaning-vs-dry-cleaning"
                className="inline-text-link"
              >
                wet cleaning vs. traditional dry cleaning guide
              </Link>{" "}
              or explore{" "}
              <Link href="/services" className="inline-text-link">
                all garment services
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
      <section className="wet-steps">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow eyebrow-light">
              A GARMENT-FIRST APPROACH
            </span>
            <h2>Care is a process, not a shortcut.</h2>
          </div>
          <div className="wet-step-grid">
            <article>
              <span>01</span>
              <Shirt aria-hidden="true" />
              <h3>Assess</h3>
              <p>
                Consider the fabric, construction, care label and any visible
                concerns or stains.
              </p>
            </article>
            <article>
              <span>02</span>
              <Droplets aria-hidden="true" />
              <h3>Choose the process</h3>
              <p>
                Use appropriate water-based settings and professional
                biodegradable cleaning products.
              </p>
            </article>
            <article>
              <span>03</span>
              <Leaf aria-hidden="true" />
              <h3>Finish with care</h3>
              <p>
                Handle and finish the garment with its material and intended use
                in mind.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section className="section-pad">
        <div className="container faq-layout">
          <div>
            <span className="eyebrow">GOOD TO KNOW</span>
            <h2>
              Wet cleaning, <em>explained.</em>
            </h2>
            <p>
              Have a question about a particular garment in South Surrey or
              White Rock? Our team can help you understand what to ask before
              you bring it in.
            </p>
            <Link href="/contact" className="underlined-link">
              Contact C&amp;K Courtesy Cleaners{" "}
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <div className="faq-list">
            {faqs.map((faq) => (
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
      <Callout />
    </>
  );
}
