"use client";

import * as React from "react";
import { Check, Copy } from "lucide-react";
import { Section } from "@/components/layout/section";
import { ContactForm } from "@/components/sections/contact-form";
import { personalInfo } from "@/data/personal";
import { useChat } from "@/lib/chat-context";

export function Contact() {
  const { openChat } = useChat();
  const [copied, setCopied] = React.useState(false);

  React.useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = () => {
    navigator.clipboard?.writeText(personalInfo.email).then(() => setCopied(true));
  };

  const links = [
    { label: "GitHub", href: personalInfo.github },
    { label: "LinkedIn", href: personalInfo.linkedin },
  ];

  return (
    <Section id="contact" index="05" title="Contact">
      <p className="text-sm leading-relaxed">
        Whether it&apos;s a full-time role or a project that needs a full-stack engineer, I&apos;d love to hear from you.
      </p>

      <div className="mt-4 flex items-center gap-1">
        <a href={`mailto:${personalInfo.email}`} className="link break-all font-mono text-sm">
          {personalInfo.email}
        </a>
        <button
          type="button"
          onClick={copy}
          aria-label="Copy email address"
          className="flex size-8 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:text-foreground"
        >
          {copied ? <Check className="size-3.5 text-ok" aria-hidden /> : <Copy className="size-3.5" aria-hidden />}
        </button>
        <span className="sr-only" role="status">
          {copied ? "Email address copied" : ""}
        </span>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
        {links.map(({ label, href }) =>
          href ? (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="link">
              {label}
            </a>
          ) : null
        )}
        <button type="button" onClick={openChat} className="link cursor-pointer">
          Ask the assistant
        </button>
      </div>

      <ContactForm />
    </Section>
  );
}
