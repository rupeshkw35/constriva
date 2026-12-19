"use client";
import { useState, useRef } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { site, gallery, nav } from "@/data/resort";
import { Heading, Picture } from "./PageBanner";
export default function Gallery() {
  const [group, setGroup] = useState(0),
    [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const photos = gallery.groups[group],
    current = photos[index];
  function shift(n: number) {
    setIndex((index + n + photos.length) % photos.length);
  }
  return (
    <section className="gallery warm">
      <Heading data={gallery} />
      <div className="filters">
        {site.gallery.categories.map((category, i) => (
          <button
            key={category}
            aria-pressed={i === group}
            onClick={() => {
              setIndex(0);
              setGroup(i);
            }}
          >
            {category}
          </button>
        ))}
      </div>
      <div className="galleryGrid" key={group}>
        {photos.map((p, i) => (
          <button
            key={p.image}
            onClick={() => {
              setIndex(i);
              dialog.current?.showModal();
            }}
          >
            <Picture photo={p} />
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-label={site.labels.gallery}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") shift(-1);
          if (e.key === "ArrowRight") shift(1);
        }}
      >
        <button aria-label={nav.close} onClick={() => dialog.current?.close()}>
          <X />
        </button>
        {photos.length > 1 && (
          <button aria-label={site.gallery.prev} onClick={() => shift(-1)}>
            <ArrowLeft />
          </button>
        )}
        <Image
          key={current.image}
          width={960}
          height={960}
          src={current.image}
          alt={current.imageAlt}
        />
        {photos.length > 1 && (
          <button aria-label={site.gallery.next} onClick={() => shift(1)}>
            <ArrowRight />
          </button>
        )}
      </dialog>
    </section>
  );
}
