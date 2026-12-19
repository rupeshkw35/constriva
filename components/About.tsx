import Link from "next/link";
import { Plus } from "lucide-react";
import { about, brands, process } from "@/data/resort";
import { Picture, TextLink, Icon } from "./PageBanner";
export function Brands() {
  return (
    <section className="brands center">
      <h2 className="eyebrow">{brands.eyebrow}</h2>
      <div>
        {brands.items.map((p) => (
          <Link key={p.image} href={brands.href}>
            <Picture photo={p} />
          </Link>
        ))}
      </div>
    </section>
  );
}
export default function About({ home = false }: { home?: boolean }) {
  return (
    <section className={"about " + (home ? "homeAbout" : "")} id="about">
      <div className="aboutIntro">
        <div className="eyebrow">{about.eyebrow}</div>
        <h2>
          {about.headingLine1} <em>{about.headingLine2}</em>
        </h2>
        {home && <TextLink href={about.ctaHref}>{about.ctaText}</TextLink>}
      </div>
      <Picture
        className="builders"
        photo={{ image: about.secondaryImage, imageAlt: about.secondaryImageAlt }}
      />
      <div className="storyText">
        {about.description.split("\n\n").map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <Link href={about.awardHref}>
          <Icon src={about.icon} />
          {about.award}
          <strong>{about.since}</strong>
        </Link>
      </div>
      <Link className="story" href={about.storyHref}>
        <Picture photo={{ image: about.primaryImage, imageAlt: about.primaryImageAlt }} />
        <Plus />
        <span>{about.label}</span>
      </Link>
    </section>
  );
}
export function Process() {
  return (
    <section className="process center">
      <div className="eyebrow">{process.eyebrow}</div>
      <h2>
        {process.headingLine1}
        <br />
        {process.headingLine2} <em>{process.accent}</em>
      </h2>
      <div className="steps">
        {process.items.map((item, i) => (
          <article key={item.title}>
            <div>
              <Icon src={item.icon} />
              <span>{String(i + 1).padStart(2, "0")}</span>
            </div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
