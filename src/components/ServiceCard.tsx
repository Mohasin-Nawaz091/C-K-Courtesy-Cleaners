import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export function ServiceCard({
  service,
  index = 0,
}: {
  service: {
    slug: string;
    title: string;
    eyebrow: string;
    description: string;
    image: string;
    imageAlt?: string;
  };
  index?: number;
}) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className={`service-card service-card-${index % 3}`}
    >
      <div className="service-image">
        <Image
          src={service.image}
          alt={
            service.imageAlt ||
            `${service.title} at C&K Courtesy Cleaners in South Surrey`
          }
          fill
          sizes="(max-width: 620px) 100vw, (max-width: 900px) 50vw, 33vw"
          className="service-img"
        />
        <span className="service-number">0{index + 1}</span>
      </div>
      <div className="service-card-copy">
        <span className="eyebrow">{service.eyebrow}</span>
        <div className="service-card-title">
          <h3>{service.title}</h3>
          <span className="circle-arrow">
            <ArrowUpRight size={18} aria-hidden="true" />
          </span>
        </div>
        <p>{service.description}</p>
      </div>
    </Link>
  );
}
