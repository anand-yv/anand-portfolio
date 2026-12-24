"use client";

import * as React from "react";
import { personalInfo } from "@/data/personal";

/** Builds the mailto: link the form opens. No backend: it hands off to the visitor's mail app. */
export function buildMailto(email: string, from: { name: string; email: string; message: string }) {
  const name = from.name.trim();
  const subject = name ? `Hello Anand, it's ${name}` : "Hello Anand";
  const body = [from.message.trim(), "", `— ${name || "Sent from your portfolio"}${from.email.trim() ? ` (${from.email.trim()})` : ""}`].join("\n");
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function ContactForm() {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [sent, setSent] = React.useState(false);

  const canSend = message.trim().length > 0;

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSend) return;
    const a = document.createElement("a");
    a.href = buildMailto(personalInfo.email, { name, email, message });
    document.body.appendChild(a);
    a.click();
    a.remove();
    setSent(true);
  };

  const label = "mb-1.5 block text-xs text-muted-foreground";

  return (
    <form onSubmit={send} className="mt-10 space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className={label}>
            Name
          </label>
          <input id="contact-name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className="field" />
        </div>
        <div>
          <label htmlFor="contact-email" className={label}>
            Email
          </label>
          <input id="contact-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" className="field" />
        </div>
      </div>
      <div>
        <label htmlFor="contact-message" className={label}>
          Message
        </label>
        <textarea
          id="contact-message"
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            setSent(false);
          }}
          rows={4}
          required
          className="field resize-y"
        />
      </div>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <button type="submit" disabled={!canSend} className="btn btn-primary">
          Send
        </button>
        <p className="text-xs text-muted-foreground" role="status">
          {sent ? "Opening your mail app…" : "Opens a draft in your mail app."}
        </p>
      </div>
    </form>
  );
}
