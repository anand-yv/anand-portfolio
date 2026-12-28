/**
 * Ready answers for the questions most visitors ask. They are built from the same data as the page and
 * run in the browser, so they appear at once and cost nothing. Anything not matched here goes to the model.
 */
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { personalInfo } from "@/data/personal";
import { projects } from "@/data/projects";

// Words that do not change what is being asked. What is left must match an intent exactly, so a question
// with anything extra in it ("does he know Redis?", "skills in Go?") is left to the model.
const FILLER = new Set(
  ("a an the me i my you your u he his him anand anands yadav is are am does did can could would will please pls " +
    "tell show see give list what whats which has have got some any of to so and with for now currently").split(" ")
);

const reduce = (text: string) =>
  text
    .toLowerCase()
    .replace(/['’]s\b/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((word) => word && !FILLER.has(word))
    .join(" ");

const pick = (lines: string[]) => lines[Math.floor(Math.random() * lines.length)];
const ask = (...questions: string[]) => `\n[[ask: ${questions.join(" | ")}]]`;

const firstName = personalInfo.name.split(" ")[0];
const job = experience[0];

const INTENTS: { asks: string[]; answer: () => string }[] = [
  {
    asks: ["hi", "hello", "hey", "yo", "hii", "heya", "sup", "hi there", "hello there", "hey there"],
    answer: () =>
      pick(["Hey hey! 👋 Good to have you here.", "Yo! 👋 Welcome in, make yourself comfy."]) +
      ` Ask me anything about ${firstName}'s work.` +
      ask("What does he do?", "Show me his projects", "Is he open to work?"),
  },
  {
    asks: ["how", "how it going", "how going", "how doing"],
    answer: () =>
      `Chilling, thanks for asking 😄 Always happy to talk about ${firstName}.` +
      ask("What does he do?", "What are his skills?"),
  },
  {
    asks: ["who", "do", "about", "introduce", "work on", "do do"],
    answer: () =>
      `${firstName} is a full-stack developer in ${personalInfo.location.split(",")[0]}: Spring Boot on the server, React on the client. ` +
      `He's been at ${job.company} since ${job.startDate}. 🚀\n[[experience]]` +
      ask("What are his skills?", "Show me his projects"),
  },
  {
    asks: ["skills", "tech stack", "stack", "tech", "technologies", "technical skills", "tools", "tools use", "tech use", "technologies use", "skills use"],
    answer: () => pick(["Here's the toolbox 🧰", "Sure thing, this is what he works with 👇"]) + `\n[[skills]]` + ask("Where has he used them?", "Show me his projects"),
  },
  {
    asks: ["experience", "work experience", "work", "job", "where work", "where he work", "company", "background"],
    answer: () => pick(["Here's the work story so far 💼", "This is where the real-world stuff happens 👇"]) + `\n[[experience]]` + ask("What are his skills?", "Is he open to work?"),
  },
  {
    asks: ["education", "study", "studied", "where study", "where studied", "degree", "college", "university"],
    answer: () => `${education[0].institution}, ${education[0].startDate} to ${education[0].endDate}. 🎓\n[[education]]` + ask("What does he do now?"),
  },
  {
    asks: ["projects", "project", "work samples", "portfolio", "built", "build", "made"],
    answer: () => `${projects.length} to poke around in! Tap one to peek inside ✨\n[[projects]]\n[[goto:projects]]`,
  },
  {
    asks: ["contact", "how contact", "how connect", "connect", "how reach", "reach", "email", "get touch", "how get touch", "hire", "how hire", "linkedin", "github", "socials", "schedule call", "schedule meeting", "book call", "book meeting", "how schedule call", "how book call", "meet", "call"],
    answer: () => pick([`He'd love to hear from you! 🙌`, `Easy peasy, pick whichever suits you 👇`]) + `\n[[contact]]`,
  },
  {
    asks: ["resume", "cv", "download resume", "get resume"],
    answer: () => `Hot off the press 📄\n[[resume]]` + ask("How can I contact him?"),
  },
  {
    asks: ["open work", "open to work", "available", "available work", "looking job", "looking work", "hiring", "availability", "open roles"],
    answer: () =>
      (personalInfo.availability?.open ? `Yep! 🎉 ${personalInfo.availability.text}.` : "Best to ask him directly.") +
      `\n[[contact]]`,
  },
  {
    asks: ["thanks", "thank", "thank you", "thanks lot", "ty", "cool thanks", "great thanks", "nice", "cool", "awesome"],
    answer: () => pick(["Anytime! 😊", "You got it ✌️"]) + " Shout if you're curious about anything else.",
  },
  {
    asks: ["bye", "goodbye", "see ya", "cya", "later"],
    answer: () => "Catch you later! 👋 Thanks for dropping by.",
  },
];

/** The answer, with its directives, or null when the model should take the question. */
export function instantAnswer(question: string): string | null {
  // "what does he do" and "tell me about him" must not reduce to nothing, so "do" and "about" are kept.
  const key = reduce(question);
  if (!key) return null;

  const intent = INTENTS.find((i) => i.asks.includes(key));
  if (intent) return intent.answer();

  // A project asked for by name, such as "tell me about Retain".
  const name = reduce(question.replace(/\b(about|project)\b/gi, " "));
  const project = projects.find((p) => name === reduce(p.title) || name === reduce(p.id));
  if (!project) return null;
  return `Ooh, good pick! ✨ ${project.description}\n[[project:${project.id}]]` + ask("Show me his projects", "How can I contact him?");
}
