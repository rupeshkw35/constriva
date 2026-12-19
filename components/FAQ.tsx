import { faq, legal } from "@/data/resort";
import { Heading, Picture } from "./PageBanner";
import { Plus, Minus } from "lucide-react";
export default function FAQ() {
  return (
    <section className="faq classic warm">
      <Heading
        data={{
          eyebrow: faq.eyebrow,
          headingPart1: faq.headingLine1,
          headingPart2: faq.headingLine2,
          description: faq.description,
        }}
      />
      <div className="split">
        <Picture photo={faq} />
        <div>
          {faq.items.map((item) => (
            <details name="questions" open={item.defaultOpen} key={item.id}>
              <summary>
                {item.question}
                <Plus />
                <Minus />
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Privacy() {
  const policy = legal.privacyPolicy;
  return (
    <section className="privacy classic">
      <Heading data={{ ...policy, description: policy.intro }} />
      {policy.sections.map((s) => (
        <article key={s.heading}>
          <h3>{s.heading}</h3>
          <p>{s.body}</p>
        </article>
      ))}
    </section>
  );
}
