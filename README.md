# Anand Yadav · Portfolio

A developer portfolio that reads like a code editor on a desktop and feels like an app on a phone.

**[helloanand.vercel.app](https://helloanand.vercel.app)**

<p>
  <img src="docs/desktop.png" alt="Desktop view: file explorer, project list and a JSON sidebar" width="74%" valign="top">
  <img src="docs/mobile.png" alt="Phone view: project cards above a bottom dock" width="23%" valign="top">
</p>

## Highlights

- **Projects as requests.** Each one is a `GET /id` that opens with a client → api → service → db trace.
- **Editor layout on wide screens.** A file explorer on the left, tabs for projects and the resume on the right.
- **Built for thumbs.** A dock you can tap or slide along, swipeable project cards and bottom sheets.
- **AI assistant.** Answers questions about my work, powered by Gemini. Open it with `Ctrl/Cmd + K`.

## Stack

Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Motion · Gemini API · Vercel

## Run it locally

Needs Node.js 20.9 or newer.

```bash
git clone https://github.com/anand-yv/anand-portfolio.git
cd anand-portfolio
npm install
cp .env.sample .env   # add GEMINI_API_KEY to enable the assistant
npm run dev
```

Then open [localhost:3000](http://localhost:3000).

## Project layout

```
src/
├── app/          page, layout and the chat API route
├── components/   ai, layout, sections, ui
├── data/         all the site's content
├── hooks/
├── lib/          chat guard and directives, providers, utils
└── types/
```

To change what the site says, edit the files in `src/data/`. The assistant answers from the same files.

## The assistant

The key stays on the server: the browser only talks to `/api/portfolio-chat`. The route limits how fast one visitor can ask, blocks prompt-injection attempts and cuts answers that start describing its own instructions.

## Contact

[GitHub](https://github.com/anand-yv) · [LinkedIn](https://www.linkedin.com/in/anandyv/)
