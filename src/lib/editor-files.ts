/** Sent to open something in the right sidebar; `detail` is a project id or `RESUME_FILE`. */
export const OPEN_FILE = "open-file";
export const RESUME_FILE = "Resume.pdf";
/** From this width there is room for the sidebar (Tailwind's `xl`). */
export const SIDEBAR_QUERY = "(min-width: 1280px)";

export const openFile = (id: string) => window.dispatchEvent(new CustomEvent(OPEN_FILE, { detail: id }));
