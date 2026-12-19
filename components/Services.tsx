import Link from "next/link";
import { ChevronRight, CircleArrowRight } from "lucide-react";
import { serviceList, services, serviceDetail as detail, team } from "@/data/resort";
import { Picture, Features, Icon } from "./PageBanner";
export default function Services() {
  const { cta } = services;
  return (
    <section className="services warm">
      <div className="catalog">
        <div>
          <div className="eyebrow">{services.eyebrow}</div>
          <h2>
            {services.headingPart1} <em>{services.headingPart2}</em> {services.headingPart3}
          </h2>
          <p>{services.description}</p>
        </div>
        <div>
          {serviceList.map((s, i) => (
            <Link key={s.slug} id={s.slug} href={s.href}>
              <Picture photo={s} />
              <h3>{s.title}</h3>
              <div>
                <strong>{String(i + 1).padStart(2, "0")}</strong>
                <p>{s.shortDescription}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
      <div
        className="serviceCta"
        style={{ backgroundImage: cta.images.map((image) => "url(" + image + ")").join(",") }}
      >
        <h2>
          {cta.headingLine1}
          <br />
          {cta.headingLine2} <em>{cta.accent}</em>
        </h2>
        <p>{cta.description}</p>
        <Link className="button" href={cta.href}>
          {cta.button}
          <CircleArrowRight />
        </Link>
      </div>
    </section>
  );
}
export function ServiceDetail() {
  const active = serviceList.find((item) => item.slug === detail.selected)!;
  return (
    <section className="serviceDetail warm">
      <aside>
        <nav>
          {serviceList.map((s) => (
            <Link
              key={s.slug}
              aria-current={s.slug === active.slug ? "page" : undefined}
              href={s.slug === active.slug ? s.href : services.href + "#" + s.slug}
            >
              {s.title}
              <ChevronRight />
            </Link>
          ))}
        </nav>
        <div style={{ backgroundImage: "url(" + team.backgroundImage + ")" }}>
          <Icon src={detail.icon} />
          <h3>{detail.helpTitle}</h3>
          <p>{detail.help}</p>
          <Link className="button" href={active.details.ctaHref}>
            {active.details.ctaText}
            <CircleArrowRight />
          </Link>
        </div>
      </aside>
      <article>
        <Picture photo={detail} />
        <div className="eyebrow">{active.category}</div>
        <h2>
          {detail.headingPart1} <em>{detail.headingPart2}</em>
        </h2>
        <p>{detail.description}</p>
        <Features className="benefits" items={detail.features} />
        <h3>
          {detail.why} <em>{detail.accent}</em>
        </h3>
        <p>{detail.intro}</p>
        <Features className="reasons" items={detail.items} />
        <Picture photo={{ image: detail.secondaryImage, imageAlt: detail.secondaryImageAlt }} />
        <h3 className="line">
          {detail.process} <em>{detail.processAccent}</em>
        </h3>
        <p>{detail.processIntro}</p>
        <Features className="timeline" items={detail.steps} />
      </article>
    </section>
  );
}
