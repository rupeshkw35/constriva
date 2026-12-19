"use client";
import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { contact, enquiry, labels } from "@/data/resort";
export default function Form({ project = false }: { project?: boolean }) {
  const f = project ? enquiry.form : contact.form;
  const [draft, setDraft] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const body = Array.from(
      new FormData(event.currentTarget),
      ([name, value]) => name.replace(" *", "") + ": " + value,
    ).join("\n");
    const email = contact.channels.find((c) => c.href.startsWith("mailto:"));
    if (!email) return;
    const href =
      email.href +
      "?subject=" +
      encodeURIComponent(project ? f.title : contact.eyebrow) +
      "&body=" +
      encodeURIComponent(body);
    setDraft(href);
    window.location.href = href;
  }
  return (
    <form onSubmit={submit} onChange={() => setDraft("")}>
      <label>
        {f.firstNameLabel}
        <input
          name={f.firstNameLabel}
          autoComplete="name"
          required
          placeholder={f.firstNamePlaceholder}
        />
      </label>
      <label>
        {f.phoneLabel}
        <input
          name={f.phoneLabel}
          type="tel"
          pattern="(?=.*[0-9]).{5,}"
          required
          autoComplete="tel"
          placeholder={f.phonePlaceholder}
        />
      </label>
      <label>
        {f.emailLabel}
        <input
          type="email"
          name={f.emailLabel}
          autoComplete="email"
          required
          placeholder={f.emailPlaceholder}
        />
      </label>
      <label>
        {f.topicLabel}
        <select name={f.topicLabel} required defaultValue="">
          <option value="" disabled>
            {f.topicPlaceholder}
          </option>
          {f.topicOptions.map((text) => (
            <option key={text}>{text}</option>
          ))}
        </select>
      </label>
      {project && (
        <>
          <label>
            {enquiry.form.locationLabel}
            <input
              name={enquiry.form.locationLabel}
              required
              placeholder={enquiry.form.locationPlaceholder}
            />
          </label>
          <label>
            {enquiry.form.budgetLabel}
            <input
              name={enquiry.form.budgetLabel}
              list="budgets"
              placeholder={enquiry.form.budgetPlaceholder}
              inputMode="decimal"
            />
            <datalist id="budgets">
              {enquiry.form.budgetOptions.map((text) => (
                <option value={text} key={text} />
              ))}
            </datalist>
          </label>
        </>
      )}
      <label className="message">
        {f.messageLabel}
        <textarea name={f.messageLabel} required placeholder={f.messagePlaceholder} />
      </label>
      <button className="button">
        {f.submitText}
        <ArrowRight />
      </button>
      {draft && (
        <p role="status">
          {f.successMessage} <a href={draft}>{labels.draft}</a>
        </p>
      )}
    </form>
  );
}
