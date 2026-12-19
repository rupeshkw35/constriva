"use client";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { labels, reviews } from "@/data/resort";
import { Icon, Picture } from "./PageBanner";
export default function Reviews() {
  const { items } = reviews;
  const [index, setIndex] = useState(0);
  function shift(n: number) {
    setIndex((index + n + items.length) % items.length);
  }
  return (
    <section className="reviews center">
      <div className="eyebrow">{reviews.eyebrow}</div>
      <h2>
        {reviews.headingLine1}
        <br />
        <em>{reviews.headingLine2}</em>
      </h2>
      <div className="carousel">
        <button aria-label={reviews.prevLabel} onClick={() => shift(-1)}>
          <ArrowLeft />
        </button>
        <div className="reviewGrid" aria-live="polite" key={index}>
          {items.map((_, i) => {
            const r = items[(index + i) % items.length];
            return (
              <article key={r.id}>
                <Icon src={reviews.featuredImage} />
                <p>{r.quote}</p>
                <div>
                  <Picture photo={r} />
                  <div>
                    <strong>{r.author}</strong>
                    <small>{r.role}</small>
                  </div>
                  <span className="stars" role="img" aria-label={r.rating + " " + labels.stars}>
                    {Array.from({ length: r.rating }, (_, j) => (
                      <Star key={j} fill="currentColor" />
                    ))}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
        <button aria-label={reviews.nextLabel} onClick={() => shift(1)}>
          <ArrowRight />
        </button>
      </div>
      <div className="dots">
        {items.map((r, i) => (
          <button
            key={r.id}
            aria-label={items[(i - 1 + items.length) % items.length].author}
            aria-pressed={(index + 1) % items.length === i}
            onClick={() => setIndex((i - 1 + items.length) % items.length)}
          />
        ))}
      </div>
    </section>
  );
}
