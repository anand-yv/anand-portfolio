# Anand Yadav · Portfolio

I mostly build backends, so my portfolio behaves like one: you browse it in an editor, projects answer like API requests, and an assistant answers questions about me.

**[Open the live site →](https://helloanand.vercel.app)**

<p>
  <img src="docs/desktop.png" alt="Desktop view: file explorer, project list and a JSON sidebar" width="74%" valign="top">
  <img src="docs/mobile.png" alt="Phone view: project cards above a bottom dock" width="23%" valign="top">
</p>

## The editor

On a wide screen the menu is a file explorer. The right sidebar shows the section you are reading as JSON and follows your scroll. Open a project or the resume and it gets its own tab, which you can close with a middle click like in any editor.

Every project is a `GET /id`. Opening one plays a short `client → api → service → db` trace before the response arrives. Open it again and it comes straight from the cache. The trace is theatre, not a real backend call.

## On a phone

Shrinking the desktop layout would have felt wrong, so the phone gets its own controls:

- **Slide the dock.** Run a finger along the bottom bar and the page jumps section by section. A tap still works.
- **Swipe the projects.** One card at a time, with a tuner-style dial to skip through them.
- **Pull sheets down** to close them.
- **Chat above the keyboard.** The assistant resizes to the space that is actually visible.

## The assistant

A cheerful guide that answers from the same files that render the site (`src/data/`), so the two cannot drift apart. Common questions (skills, experience, projects, contact) have ready answers in the browser, so they appear at once and use no model quota. Skills, experience, education and contact show up as cards. A public text box wired to a language model needs some guarding:

```mermaid
flowchart LR
    Q[Question] --> R{"Ready answer?"}
    R -- yes --> A
    R -- no --> L{"Rate limit<br/>and length check"}
    L --> C{"Prompt injection<br/>or secrets?"}
    C -- yes --> F[Fixed reply]
    C -- no --> M[Gemini]
    M --> G["Leak guard<br/>reads the stream"]
    G --> A[Answer]
```

- Suspicious questions never reach the model.
- The reply is checked while it streams, and cut off if it starts describing its own instructions.
- The model can ask for cards and buttons by name. Their contents always come from the site's data.
- The API key stays on the server.

The limit is 8 requests a minute per visitor. It is held in memory on each serverless instance, so it slows abuse down but is not a hard cap.

## Run it

Next.js 16, React 19, TypeScript, Tailwind CSS 4 and Motion, hosted on Vercel. Needs Node.js 20.9 or newer.

```bash
git clone https://github.com/anand-yv/anand-portfolio.git
cd anand-portfolio
npm install
cp .env.sample .env   # add GEMINI_API_KEY to enable the assistant
npm run dev
```

---

[GitHub](https://github.com/anand-yv) · [LinkedIn](https://www.linkedin.com/in/anandyv/)
