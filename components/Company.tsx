import { Award, CalendarDays } from "lucide-react";
import { awards, why, mission, partners } from "@/data/resort";
import { Picture, Features, Heading, Icon } from "./PageBanner";
import { Brands } from "./About";
export function Mission() {
  return (
    <section className="mission">
      {mission.items.map((item) => (
        <div key={item.eyebrow}>
          <div>
            <div className="eyebrow">{item.eyebrow}</div>
            <h2>
              {item.headingPart1} <em>{item.headingPart2}</em>
            </h2>
            <p>{item.description}</p>
            <Features items={item.items} />
          </div>
          <Picture photo={item} />
        </div>
      ))}
    </section>
  );
}
export function Awards() {
  const { featured } = awards;
  return (
    <section className="awards">
      <Heading data={awards} />
      <div className="split">
        <Picture photo={awards} />
        <div>
          <div className="eyebrow">{featured.eyebrow}</div>
          <h2>{featured.title}</h2>
          <p>{featured.description}</p>
          <div className="meta">
            <CalendarDays />
            {featured.date}
            <Award />
            {featured.category}
          </div>
        </div>
      </div>
      <h2 className="lined">
        {awards.subtitle} <em>{awards.accent}</em>
      </h2>
      <div className="awardGrid">
        {awards.items.map((a) => (
          <article key={a.title}>
            <Icon src={a.icon} />
            <h3>{a.title}</h3>
            <p>{a.description}</p>
            <strong>{a.date}</strong>
          </article>
        ))}
      </div>
    </section>
  );
}
export function Why() {
  return (
    <section className="why">
      <Heading
        data={{
          eyebrow: why.eyebrow,
          headingPart1: why.headingLine1,
          headingPart2: why.headingLine2,
          description: why.sideDescription,
        }}
      />
      <div className="split">
        <Picture photo={why} />
        <Features items={why.items} />
      </div>
      <div className="advantage">
        <div>
          <h2>
            {why.headingPart1} <em>{why.headingPart2}</em>
          </h2>
          <p>{why.description}</p>
        </div>
        <Features items={why.stats} />
      </div>
    </section>
  );
}
export function Partners() {
  return (
    <section className="partners warm classic">
      <Heading data={partners} />
      <div
        className="partnerBg"
        style={{ backgroundImage: "url(" + partners.backgroundImage + ")" }}
      >
        <Brands />
      </div>
      <Features items={partners.items} />
      <div className="split">
        <Picture photo={partners} />
        <div>
          <div className="eyebrow">{partners.label}</div>
          <h2>
            {partners.title} <em>{partners.accent}</em>
          </h2>
          <p>{partners.body}</p>
        </div>
      </div>
    </section>
  );
}
