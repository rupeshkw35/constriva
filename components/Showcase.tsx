"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services, showcase } from "@/data/resort";
import { Picture, Icon } from "./PageBanner";
export default function Showcase() {
  const list = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) setCurrent(Number((entry.target as HTMLElement).dataset.index));
      },
      { rootMargin: "-40% 0px -49% 0px" },
    );
    for (const item of el.children) observer.observe(item);
    return () => observer.disconnect();
  }, []);
  return (
    <section
      className="showcase"
      style={{ backgroundImage: "url(" + showcase.backgroundImage + ")" }}
    >
      <div className="showTitle">
        <div>
          <div className="eyebrow">{services.eyebrow}</div>
          <h2>
            {services.headingPart1} {services.headingPart2} {services.headingPart3}
          </h2>
        </div>
        <Link
          href={services.href}
          style={{ "--texture": "url(" + showcase.image + ")" } as CSSProperties}
        >
          {showcase.title}
        </Link>
      </div>
      <div className="showGrid">
        <div>
          <div className="showMedia">
            <Picture
              key={current}
              eager
              photo={{
                image: showcase.items[current].featuredImage,
                imageAlt: showcase.items[current].imageAlt,
              }}
            />
            <div>
              {String(current + 1).padStart(2, "0")}
              <span>{showcase.brand}</span>
            </div>
          </div>
          <div className="showInfo">
            <h2>
              {showcase.headingLine1} <em>{showcase.headingLine2}</em>
            </h2>
            <p>{showcase.description}</p>
          </div>
        </div>
        <div ref={list} className="serviceList">
          {showcase.items.map((item, i) => (
            <Link key={item.title} href={item.href} data-index={i}>
              <h3>
                <Icon src={item.icon} />
                {item.title}
              </h3>
              <Picture photo={item} />
              <p>{item.description}</p>
              <strong>
                {services.learnMoreText}
                <ArrowRight />
              </strong>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
