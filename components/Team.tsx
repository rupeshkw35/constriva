import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { team, teamDetail as member, labels } from "@/data/resort";
import { Picture, Heading, Features, Icon } from "./PageBanner";
const { featured } = team;
const drawing = { backgroundImage: "url(" + team.backgroundImage + ")" };
export default function Team() {
  return (
    <section className="team">
      <Heading data={team} />
      <Link href={featured.href} className="leader" style={drawing}>
        <Picture photo={featured} />
        <div>
          <div className="eyebrow">{featured.eyebrow}</div>
          <h2>{featured.title}</h2>
          <h3>{featured.role}</h3>
          <p>{featured.description}</p>
        </div>
      </Link>
      <h2 className="lined">
        {team.subtitle} <em>{team.accent}</em>
      </h2>
      <div className="teamGrid">
        {team.items.map((item) => (
          <Link key={item.title} href={item.href}>
            <Picture photo={item} />
            <h3>{item.title}</h3>
            <p>{item.role}</p>
          </Link>
        ))}
      </div>
      <Features items={team.stats} />
    </section>
  );
}
export function TeamDetail() {
  return (
    <section className="member">
      <Link href={member.backHref}>
        <ArrowLeft />
        {labels.back}
      </Link>
      <div className="split">
        <Picture photo={member} />
        <div>
          <div className="eyebrow">{member.eyebrow}</div>
          <h2>{featured.title}</h2>
          <h3>{featured.role}</h3>
          <p>{member.description}</p>
          <Features items={member.stats} />
        </div>
      </div>
      <div className="bio">
        <div>
          <h2>
            {member.headingPart1} <em>{member.headingPart2}</em>
          </h2>
          <p>{member.body}</p>
        </div>
        <Features items={member.items} />
      </div>
      <blockquote style={{ backgroundImage: "url(" + member.backgroundImage + ")" }}>
        <Icon src={member.quoteIcon} />
        {member.quote}
      </blockquote>
    </section>
  );
}
