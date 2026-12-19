"use client";
import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ChevronDown, ArrowRight } from "lucide-react";
import { header, nav, route } from "@/data/resort";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const pathname = usePathname();
  const current = route(pathname);
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState("");
  function close() {
    setOpen(false);
    setExpanded("");
  }
  function isItemActive(href: string, children: { href: string }[]) {
    if (href === "/") return current === "/";
    if (current === href) return true;
    if (children.some((child) => route(child.href.split("#")[0]) === current)) return true;
    if (href === "/our-services" && current === "/services-detail") return true;
    if (href === "/projects" && current === "/projects-detail") return true;
    if (href === "/blog" && current === "/blog-detail") return true;
    if (href === "/about-us" && current === "/team-detail") return true;
    return false;
  }
  return (
    <header
      className={styles.header}
      onKeyDown={(e) => {
        if (e.key === "Escape") close();
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) close();
      }}
    >
      <Link href={header.links[0].href} onClick={close}>
        <Image
          className={styles.logo}
          src={header.logo}
          alt={header.logoAlt}
          width={273}
          height={85}
          loading="eager"
        />
      </Link>
      <nav className={styles.nav} aria-label={nav.primary} data-open={open}>
        {header.links.map(({ name, href, children }, i) => {
          const links = children ?? [];
          const isActive = isItemActive(href, links);
          return (
            <div
              key={href}
              className={styles.item}
              onMouseEnter={() => {
                if (!open) setExpanded(href);
              }}
              onMouseLeave={() => {
                if (!open) setExpanded("");
              }}
            >
              <Link
                data-highlight={isActive}
                aria-current={current === href ? "page" : undefined}
                href={href}
                onClick={close}
              >
                {name}
              </Link>
              {links.length > 0 && (
                <>
                  <button
                    className={i === 1 ? styles.company : ""}
                    aria-label={name}
                    aria-expanded={expanded === href}
                    onClick={() => setExpanded(open && expanded === href ? "" : href)}
                  >
                    <ChevronDown />
                  </button>
                  {expanded === href && (
                    <div className={styles.dropdown + " rise"}>
                      {links.map((item) => (
                        <Link key={item.name} href={item.href} onClick={close}>
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          );
        })}
      </nav>
      <Link onClick={close} className={"button " + styles.cta} href={header.buttonHref}>
        {header.button}
        <ArrowRight />
      </Link>
      <button
        className={styles.menu}
        aria-label={nav.toggle}
        aria-expanded={open}
        onClick={() => (open ? close() : setOpen(true))}
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}
