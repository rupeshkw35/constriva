import Link from "next/link";
import { ArrowRight, CalendarDays, MapPin, Check } from "lucide-react";
import { projects, projectDetail as detail, team } from "@/data/resort";
import { Picture, Features } from "./PageBanner";
function ProjectCard({ item, home }: { home: boolean; item: (typeof projects.items)[number] }) {
  return (
    <Link className="project" href={item.href}>
      <Picture photo={home ? item : { ...item, image: item.listImage }} />
      <div>
        <MapPin />
        {item.title}
        <CalendarDays />
        {item.date}
      </div>
    </Link>
  );
}
export default function Projects({ home = false }: { home?: boolean }) {
  return (
    <section className={"projects " + (home ? "featured" : "center")}>
      <div className="eyebrow">{projects.eyebrow}</div>
      <div className="projectTitle">
        <h2>
          {projects.headingPart1}
          <br />
          <em>{projects.headingPart2}</em>
        </h2>
        {home && (
          <Link href={projects.viewAllHref}>
            {projects.viewAllText}
            <ArrowRight />
          </Link>
        )}
      </div>
      <div className="projectGrid">
        {Array.from({ length: home ? 1 : projects.rows }, (_, i) =>
          projects.items.map((item) => <ProjectCard key={i + item.slug} item={item} home={home} />),
        )}
      </div>
    </section>
  );
}
export function ProjectDetail() {
  return (
    <section className="projectDetail warm">
      <aside style={{ backgroundImage: "url(" + team.backgroundImage + ")" }}>
        <div className="eyebrow">{detail.eyebrow}</div>
        <Features items={detail.items} />
      </aside>
      <article>
        <div className="eyebrow">{projects.eyebrow}</div>
        <h2>
          {detail.headingPart1}
          <br />
          <em>{detail.headingPart2}</em>
        </h2>
        <p>{detail.description}</p>
        {detail.sections.map((s) => (
          <div key={s.heading}>
            <h3 className="line">{s.heading}</h3>
            <p>{s.body}</p>
          </div>
        ))}
        <ul>
          {detail.highlights.map((item) => (
            <li key={item}>
              <Check />
              {item}
            </li>
          ))}
        </ul>
        {detail.photos.map((p) => (
          <Picture key={p.image} photo={p} />
        ))}
      </article>
    </section>
  );
}
