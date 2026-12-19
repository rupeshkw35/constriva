import { MapPin, Phone, Mail, ExternalLink } from "lucide-react";
import { contact, enquiry } from "@/data/resort";
import { Features, Heading, Picture } from "./PageBanner";
import Form from "./Form";
export default function Contact() {
  const address = contact.channels[0];
  return (
    <section
      className="contact warm classic"
      style={{ backgroundImage: "url(" + contact.backgroundImage + ")" }}
    >
      <div className="eyebrow">{contact.eyebrow}</div>
      <h2>
        {contact.headingLine1}
        <br />
        {contact.headingLine2} <em>{contact.accent}</em>
      </h2>
      <p>{contact.description}</p>
      <div className="channels">
        {contact.channels.map((c) => {
          const Icon = { MapPin, Phone, Mail }[c.icon as "MapPin" | "Phone" | "Mail"];
          return (
            <a key={c.title} href={c.href}>
              <Icon />
              <div>
                <small>{c.title}</small>
                {c.linkText}
              </div>
            </a>
          );
        })}
      </div>
      <div className="contactGrid">
        <Picture photo={contact} />
        <Form />
      </div>
      <div className="map" style={{ backgroundImage: "url(" + contact.map + ")" }}>
        <div>
          <p>
            <MapPin />
            {address.linkText}
          </p>
          <a className="button" href={address.href} target="_blank" rel="noreferrer">
            {contact.mapsButton}
            <ExternalLink />
          </a>
        </div>
      </div>
    </section>
  );
}
export function Enquiry() {
  return (
    <section className="enquiry warm classic">
      <Heading data={enquiry} />
      <div className="formPanel">
        <h3 className="line">{enquiry.form.title}</h3>
        <Form project />
      </div>
      <Features items={enquiry.items} />
    </section>
  );
}
