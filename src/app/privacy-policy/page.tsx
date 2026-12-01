import type { Metadata } from "next";
import Link from "next/link";
import { business } from "@/lib/business";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { buildPageMetadata, buildWebPageSchema } from "@/lib/seo";

const title = "Privacy Policy";
const description =
  "Website privacy information for C&K Courtesy Cleaners in South Surrey, BC, covering enquiries, embedded maps and third-party services.";

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  path: "/privacy-policy",
});

export default function PrivacyPage() {
  return (
    <>
      <JsonLd
        data={buildWebPageSchema({
          title,
          description,
          path: "/privacy-policy",
        })}
      />
      <section className="section-pad">
        <div className="container narrow-copy">
          <Breadcrumbs
            variant="dark"
            items={[
              { name: "Home", href: "/" },
              { name: "Privacy policy", href: "/privacy-policy" },
            ]}
          />
          <span className="eyebrow">WEBSITE INFORMATION</span>
          <h1>Privacy policy</h1>
          <p>
            This is a starter privacy notice for {business.name} and must be
            reviewed and finalized by the business before full production
            launch.
          </p>
          <h2>Contact enquiries</h2>
          <p>
            When you call {business.phoneDisplay} or email{" "}
            <a href={`mailto:${business.email}`} className="inline-text-link">
              {business.email}
            </a>
            , your message is handled directly via telephone or email. This
            static website does not store personal form submissions on a web
            server.
          </p>
          <h2>Analytics and third-party services</h2>
          <p>
            Our{" "}
            <Link href="/contact" className="inline-text-link">
              Contact &amp; Location page
            </Link>{" "}
            embeds Google Maps to help visitors find {business.shoppingCentre}{" "}
            in South Surrey. If Google Analytics or additional third-party
            services are enabled, this policy should be updated to describe the
            information collected and how visitors can manage preferences.
          </p>
          <h2>Questions</h2>
          <p>
            For privacy questions, please contact {business.name} at{" "}
            {business.address} or by phone at {business.phoneDisplay}.
          </p>
        </div>
      </section>
    </>
  );
}
