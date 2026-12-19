import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { nav, type Banner, type Feature, type Intro, type Photo } from "@/data/resort";
export function Picture({
  photo,
  className = "",
  eager = false,
}: {
  photo: Photo;
  className?: string;
  eager?: boolean;
}) {
  return (
    <span className={"picture " + className}>
      <Image
        fill
        src={photo.image}
        alt={photo.imageAlt}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
      />
    </span>
  );
}
export function Icon({ src }: { src: string }) {
  return <Image className="icon" width={90} height={90} src={src} alt="" />;
}
export function Heading({ data }: { data: Intro }) {
  return (
    <div className="heading center">
      <div className="eyebrow">{data.eyebrow}</div>
      <h2>
        {data.headingPart1} <em>{data.headingPart2}</em>
      </h2>
      {data.description && <p>{data.description}</p>}
    </div>
  );
}
export function Features({ items, className = "" }: { items: Feature[]; className?: string }) {
  return (
    <div className={"features " + className}>
      {items.map((item) => (
        <div key={item.icon}>
          <Icon src={item.icon} />
          <div>
            <strong>{item.title}</strong>
            {item.description && <p>{item.description}</p>}
          </div>
        </div>
      ))}
    </div>
  );
}
export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="textLink">
      <span>{children}</span>
      <ArrowRight />
    </Link>
  );
}
export default function PageBanner({ data }: { data: Banner }) {
  return (
    <section
      className="banner"
      data-compact={data.layout.compact}
      style={{
        aspectRatio: `1349 / ${data.layout.bannerHeight}`,
        marginTop: `calc(${data.layout.headerHeight} * var(--unit) - 6.5rem)`,
      }}
    >
      <Picture photo={{ image: data.backgroundImage, imageAlt: data.backgroundAlt }} eager />
      <div>
        <h1>{data.headingPart1}</h1>
        <nav aria-label={nav.breadcrumb}>
          {data.breadcrumbs.map(({ href, name }, i) =>
            i ? (
              <span key={href}>
                <ChevronRight />
                {name}
              </span>
            ) : (
              <Link key={href} href={href}>
                {name}
              </Link>
            ),
          )}
        </nav>
      </div>
    </section>
  );
}
