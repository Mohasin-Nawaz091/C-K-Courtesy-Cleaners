import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { buildBreadcrumbSchema, type CrumbItem } from "@/lib/seo";
import { JsonLd } from "./JsonLd";

export function Breadcrumbs({
  items,
  variant = "light",
}: {
  items: CrumbItem[];
  variant?: "light" | "dark";
}) {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(items)} />
      <nav
        aria-label="Breadcrumb"
        className={`breadcrumbs ${variant === "light" ? "breadcrumbs-light" : "breadcrumbs-dark"}`}
      >
        <ol>
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <li key={item.href}>
                {isLast ? (
                  <span aria-current="page">{item.name}</span>
                ) : (
                  <>
                    <Link href={item.href}>{item.name}</Link>
                    <ChevronRight size={13} aria-hidden="true" />
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
