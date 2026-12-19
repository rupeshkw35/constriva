import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { header, footer } from "@/data/resort";
export default function Footer() {
  return (
    <footer>
      <div className="footerGrid">
        <div>
          <Link href={header.links[0].href}>
            <Image width={303} height={97} src={footer.logo} alt={footer.logoAlt} />
          </Link>
          <p>{footer.tagline}</p>
          <div className="social">
            {footer.social.map((s) => {
              const icon = <Image width={45} height={45} src={s.icon} alt={s.name} key={s.name} />;
              return s.href ? (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                >
                  {icon}
                </a>
              ) : (
                icon
              );
            })}
          </div>
        </div>
        {footer.columns.map((column) => (
          <div key={column.title}>
            <h3>{column.title}</h3>
            {column.links.map((item) => (
              <Link key={item.name} href={item.href}>
                <ChevronRight />
                {item.name}
              </Link>
            ))}
          </div>
        ))}
      </div>
      <div className="copyright">
        <span>{footer.bottomBar.copyright}</span>
        <span className="poweredBy">
          {footer.bottomBar.poweredBy.text}{" "}
          <a
            href={footer.bottomBar.poweredBy.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {footer.bottomBar.poweredBy.name}
          </a>
        </span>
      </div>
    </footer>
  );
}
