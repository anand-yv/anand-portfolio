"use client";

import * as React from "react";
import { Menu, MessageCircle, X } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";
import { Explorer } from "./explorer";
import { MobileDock } from "./mobile-dock";
import { useChat } from "@/lib/chat-context";
import { personalInfo } from "@/data/personal";
import { cn } from "@/lib/utils";

const navLinks = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;

type NavId = (typeof navLinks)[number]["id"];

// Sections watched by the scroll-spy, in page order, and the nav item each one marks.
const SPY: [string, NavId][] = [
  ["about", "about"],
  ["projects", "projects"],
  ["experience", "experience"],
  ["education", "experience"],
  ["skills", "skills"],
  ["contact", "contact"],
];

export function useActiveSection() {
  const [active, setActive] = React.useState<NavId>("about");

  React.useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const { scrollHeight } = document.documentElement;
      // The last section may be too short to ever reach the reading line.
      if (window.scrollY > 0 && window.innerHeight + window.scrollY >= scrollHeight - 2) {
        setActive("contact");
        return;
      }
      // The current section is the lowest one whose top has passed 40% of the viewport.
      const line = window.innerHeight * 0.4;
      let current: NavId = "about";
      let best = -Infinity;
      for (const [id, nav] of SPY) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= line && top > best) {
          best = top;
          current = nav;
        }
      }
      setActive(current);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return active;
}

function NavList({ active, onNavigate, itemClassName }: { active: NavId; onNavigate?: () => void; itemClassName: string }) {
  return (
    <ul>
      {navLinks.map(({ id, label }) => (
        <li key={id}>
          <a
            href={`#${id}`}
            onClick={onNavigate}
            aria-current={active === id ? "location" : undefined}
            className={cn(
              "flex items-center gap-2 text-sm transition-colors",
              itemClassName,
              active === id ? "font-medium text-foreground" : "text-muted-foreground hover:text-foreground"
            )}
          >
            {label}
            {active === id ? <span aria-hidden className="size-1 rounded-full bg-foreground" /> : null}
          </a>
        </li>
      ))}
    </ul>
  );
}

export function Navbar() {
  const active = useActiveSection();
  const { openChat } = useChat();
  const [menuOpen, setMenuOpen] = React.useState(false);
  const menuButton = React.useRef<HTMLButtonElement>(null);
  const closeMenu = () => setMenuOpen(false);

  React.useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMenuOpen(false);
      menuButton.current?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <>
      {/* wide screens: a file explorer in the margin */}
      <nav aria-label="Main" className="fixed left-3 top-8 z-40 hidden w-40 lg:block">
        <Explorer links={navLinks} active={active} />
      </nav>
      <div className="fixed right-6 top-6 z-40 hidden lg:block xl:right-[27.5rem] 2xl:right-[37.5rem]">
        <ThemeToggle />
      </div>

      {/* narrow screens: slim top bar */}
      <header className="fixed inset-x-0 top-0 z-50 border-b bg-background lg:hidden">
        <div className="flex h-14 items-center justify-between px-5">
          <a href="#about" onClick={closeMenu} className="text-sm font-medium">
            {personalInfo.name}
          </a>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => {
                closeMenu();
                openChat();
              }}
              aria-label="Open portfolio chat"
              className="flex size-9 max-sm:hidden items-center justify-center rounded-md text-muted-foreground transition-colors hover:text-foreground"
            >
              <MessageCircle className="size-4" aria-hidden />
            </button>
            <ThemeToggle />
            <button
              ref={menuButton}
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="flex size-9 max-sm:hidden items-center justify-center rounded-md text-muted-foreground transition-colors hover:text-foreground"
            >
              {menuOpen ? <X className="size-4" aria-hidden /> : <Menu className="size-4" aria-hidden />}
            </button>
          </div>
        </div>
        <nav id="mobile-nav-menu" aria-label="Mobile" hidden={!menuOpen} className="border-t px-5 py-2">
          <NavList active={active} onNavigate={closeMenu} itemClassName="py-2.5" />
        </nav>
      </header>

      {/* phones: the menu and the assistant move to the foot */}
      <MobileDock active={active} />
    </>
  );
}
