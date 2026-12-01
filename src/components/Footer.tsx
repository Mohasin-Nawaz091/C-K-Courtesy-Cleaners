import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, MapPin, Phone, Mail, Leaf } from "lucide-react";
import { business, navItems } from "@/lib/business";
import logoImg from "../../assets/logo.png";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-bg" aria-hidden="true" />
      <div className="footer-overlay" aria-hidden="true" />
      <div className="container footer-main">
        <div className="footer-brand">
          <Link
            href="/"
            className="brand brand-footer"
            aria-label="C&K Courtesy Cleaners home"
          >
            <Image
              src={logoImg}
              alt="C&K Courtesy Cleaners logo"
              width={184}
              height={46}
              className="brand-logo brand-logo-footer"
            />
          </Link>
          <p>
            C&amp;K Courtesy Cleaners provides thoughtful dry cleaning
            alternatives and 100% water-based wet cleaning in South Surrey,
            Surrey, and White Rock, BC.
          </p>
          <span className="footer-note">
            <Leaf size={15} aria-hidden="true" /> Serving South Surrey &amp;
            the Semiahmoo Peninsula.
          </span>
        </div>
        <div>
          <h3>Explore</h3>
          <div className="footer-links">
            {navItems
              .filter((item) => item.href !== "/")
              .map((item) => (
                <Link href={item.href} key={item.href}>
                  {item.label}
                </Link>
              ))}
            <Link href="/guides">Care guides</Link>
          </div>
        </div>
        <div>
          <h3>Get in touch</h3>
          <div className="footer-contact">
            <a href={business.googleMaps} target="_blank" rel="noreferrer">
              <MapPin size={16} aria-hidden="true" />
              <span>{business.address}</span>
            </a>
            <a href={`tel:${business.phoneLink}`}>
              <Phone size={16} aria-hidden="true" />
              <span>{business.phoneDisplay}</span>
            </a>
            <a href={`mailto:${business.email}`}>
              <Mail size={16} aria-hidden="true" />
              <span>{business.email}</span>
            </a>
          </div>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>
          © {new Date().getFullYear()} {business.name}. All rights reserved.
        </span>
        <Link href="/privacy-policy">Privacy policy</Link>
        <a href={business.googleMaps} target="_blank" rel="noreferrer">
          Find us in South Surrey <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
