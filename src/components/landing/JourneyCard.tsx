import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Journey } from "@/data/landing";

export function JourneyCard({ journey, className }: { journey: Journey; className?: string }) {
  return (
    <article className={className ? `journey-card ${className}` : "journey-card"}>
      <div className="journey-card__body">
        <h3>
          <span>{journey.from}</span>
          <b aria-label="đến">⇄</b>
          <span>{journey.to}</span>
        </h3>
        <p className="journey-card__price">{journey.priceLabel}</p>
      </div>
      <div className="journey-card__image">
        <Image src={journey.image} alt={journey.imageAlt} fill sizes="(max-width: 768px) 64px, 25vw" />
      </div>
      <div className="journey-card__footer">
        <Link href={journey.href}>
          {journey.linkLabel}
          <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
