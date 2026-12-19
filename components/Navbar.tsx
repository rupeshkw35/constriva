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
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState("");
  function close() {
    setOpen(false);
    setExpanded("");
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
        {header.links.map(({ name, href, children, active }, i) => {
          const links = children ?? [];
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
                data-highlight={active}
                aria-current={route(pathname) === href ? "page" : undefined}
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
