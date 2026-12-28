"use client";

import * as React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSanitize from "rehype-sanitize";
import { Check, Copy, RotateCcw } from "lucide-react";
import { ContactCard, EducationCard, EmailButton, ExperienceCard, ProjectList, ProjectsCard, ResumeButton, SkillsCard } from "@/components/ai/chat-cards";
import { projects } from "@/data/projects";
import type { ChatCard, GotoTarget } from "@/lib/chat-directives";
import { cn } from "@/lib/utils";

export type ChatMessage = {
  id: number;
  role: "user" | "assistant";
  content: string;
  isLoading?: boolean;
  /** Set when the request failed; `retryText` is the question to resend. */
  error?: boolean;
  retryText?: string;
  /** Parsed from assistant directives (validated against portfolio data). */
  projects?: string[];
  goto?: GotoTarget[];
  email?: boolean;
  resume?: boolean;
  cards?: ChatCard[];
  suggestions?: string[];
};

const GOTO_LABELS: Record<GotoTarget, string> = {
  about: "About",
  skills: "Skills",
  projects: "Projects",
  experience: "Experience",
  education: "Education",
  contact: "Contact",
};

function TypingIndicator() {
  return (
    <div className="flex items-center gap-1 px-1 py-1" aria-label="Assistant is typing" role="status">
      {[0, 120, 240].map((delay) => (
        <span
          key={delay}
          className="size-1.5 animate-bounce rounded-full bg-muted-foreground/70"
          style={{ animationDelay: `${delay}ms` }}
        />
      ))}
    </div>
  );
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = React.useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        navigator.clipboard?.writeText(text).then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        });
      }}
      className="inline-flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
      aria-label="Copy answer"
    >
      {copied ? <Check className="size-3" /> : <Copy className="size-3" />}
      {copied ? "copied" : "copy"}
    </button>
  );
}

const CARDS: Record<ChatCard, React.ComponentType> = {
  skills: SkillsCard,
  experience: ExperienceCard,
  education: EducationCard,
  contact: ContactCard,
  projects: ProjectsCard,
};

function ActionButtons({ message, onGoto }: { message: ChatMessage; onGoto: (target: GotoTarget) => void }) {
  // The contact card already holds the email and resume buttons.
  const contact = message.cards?.includes("contact");
  const email = message.email && !contact;
  const resume = message.resume && !contact;
  if (!message.goto?.length && !email && !resume) return null;
  return (
    <div className="flex flex-wrap gap-1.5">
      {message.goto?.map((t) => (
        <button key={t} type="button" onClick={() => onGoto(t)} className="btn gap-1 px-2.5 py-1 text-xs text-foreground">
          ↓ {GOTO_LABELS[t]}
        </button>
      ))}
      {email ? <EmailButton /> : null}
      {resume ? <ResumeButton /> : null}
    </div>
  );
}

const markdownClasses =
  "text-sm leading-relaxed [&_a]:underline [&_a]:underline-offset-4 [&_code]:rounded [&_code]:bg-background [&_code]:px-1 [&_code]:font-mono [&_code]:text-[0.8em] [&_li]:my-0.5 [&_ol]:my-1.5 [&_ol]:list-decimal [&_ol]:pl-4 [&_p]:my-1.5 [&_p:first-child]:mt-0 [&_p:last-child]:mb-0 [&_strong]:font-semibold [&_ul]:my-1.5 [&_ul]:list-disc [&_ul]:pl-4";

function MessageBubble({
  message,
  isLast,
  busy,
  onSend,
  onRetry,
  onGoto,
}: {
  message: ChatMessage;
  isLast: boolean;
  busy: boolean;
  onSend: (text: string) => void;
  onRetry: (id: number) => void;
  onGoto: (target: GotoTarget) => void;
}) {
  const isUser = message.role === "user";

  if (isUser) {
    return (
      <div data-question className="flex justify-end">
        <div className="max-w-[85%] rounded-md bg-foreground px-3 py-2 text-sm leading-relaxed break-words text-background">
          <p className="whitespace-pre-wrap">{message.content}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-start gap-2">
      <div
        className={cn(
          "max-w-[92%] rounded-md border px-3 py-2 break-words",
          message.error ? "border-destructive" : "bg-card text-foreground"
        )}
      >
        {message.isLoading ? (
          <TypingIndicator />
        ) : message.error ? (
          <div className="space-y-2 text-sm">
            <p>{message.content}</p>
            <button
              type="button"
              onClick={() => onRetry(message.id)}
              disabled={busy}
              className="link inline-flex items-center gap-1 disabled:opacity-50"
            >
              <RotateCcw className="size-3.5" aria-hidden /> try again
            </button>
          </div>
        ) : (
          <div className={markdownClasses}>
            <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeSanitize]}>
              {message.content}
            </ReactMarkdown>
          </div>
        )}
      </div>

      {!message.isLoading && !message.error ? (
        <>
          {message.cards?.map((name) => {
            const Card = CARDS[name];
            return <Card key={name} />;
          })}
          {/* The full list already holds any project that would be picked out. */}
          {message.projects?.length && !message.cards?.includes("projects") ? (
            <ProjectList items={projects.filter((p) => message.projects?.includes(p.id))} />
          ) : null}
          <ActionButtons message={message} onGoto={onGoto} />
          {isLast && !busy && message.suggestions?.length ? (
            <div className="flex flex-wrap gap-1.5">
              {message.suggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => onSend(s)}
                  className="btn px-2.5 py-1 text-left text-xs font-normal"
                >
                  {s}
                </button>
              ))}
            </div>
          ) : null}
          {message.content ? <CopyButton text={message.content} /> : null}
        </>
      ) : null}
    </div>
  );
}

type ChatMessageListProps = {
  messages: ChatMessage[];
  showWelcome: boolean;
  starterPrompts: readonly string[];
  busy: boolean;
  scrollRef?: React.RefObject<HTMLDivElement | null>;
  onSend: (text: string) => void;
  onRetry: (id: number) => void;
  onGoto: (target: GotoTarget) => void;
};

export function ChatMessageList({
  messages,
  showWelcome,
  starterPrompts,
  busy,
  scrollRef,
  onSend,
  onRetry,
  onGoto,
}: ChatMessageListProps) {
  return (
    <div
      ref={scrollRef}
      className="scroll-contain min-h-0 flex-1 space-y-3 overflow-x-hidden overflow-y-auto px-4 py-4"
      role="log"
      aria-live="polite"
      aria-relevant="additions"
    >
      {showWelcome ? (
        <div className="space-y-3">
          <div className="max-w-[92%] rounded-md border bg-card px-3 py-2 text-sm leading-relaxed text-foreground">
            <p>
              Hey! 👋 I&apos;m Anand&apos;s AI sidekick. Projects, skills, experience, saying hi to him: ask away,
              no formalities needed.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {starterPrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => onSend(prompt)}
                disabled={busy}
                className="btn px-2.5 py-1 text-left text-xs font-normal"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {messages.map((message, i) => (
        <MessageBubble
          key={message.id}
          message={message}
          isLast={i === messages.length - 1}
          busy={busy}
          onSend={onSend}
          onRetry={onRetry}
          onGoto={onGoto}
        />
      ))}
    </div>
  );
}
