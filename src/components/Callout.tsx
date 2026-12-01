import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import fabricGreenImg from "../../assets/fabricgreen.jpg";

export function Callout() {
  return (
    <section className="callout">
      <div
        className="callout-bg"
        aria-hidden="true"
        style={{ backgroundImage: `url("${fabricGreenImg.src}")` }}
      />
      <div className="callout-overlay" aria-hidden="true" />
      <div className="container callout-inner">
        <div><span className="eyebrow eyebrow-light">A little more care goes a long way</span><h2>Have a garment in mind?</h2><p>Talk with the C&K team about the item you would like cared for.</p></div>
        <Link href="/contact" className="button button-light">Get in touch <ArrowUpRight size={16}/></Link>
      </div>
    </section>
  );
}
