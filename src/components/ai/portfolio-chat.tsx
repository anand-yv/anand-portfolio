"use client";

import * as React from "react";
import {
  ChevronDown,
  MessageCircle,
  RotateCcw,
  Send,
  X,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useChat } from "@/lib/chat-context";
import { Button } from "@/components/ui/button";
import { ChatMessageList } from "@/components/ai/chat-message-list";
import { usePortfolioChat } from "@/components/ai/use-portfolio-chat";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export function PortfolioChat() {
  const { isOpen, openChat, closeChat } = useChat();
  const reduced = useReducedMotion();
  const {
    messages,
    input,
    setInput,
    isSubmitting,
    scrollRef,
    clearChat,
    sendMessage,
    retry,
    handleSubmit,
    handleKeyDown,
    starterPrompts,
    showWelcome,
  } = usePortfolioChat();

  const handleGoto = React.useCallback(
    (target: string) => {
      closeChat();
      setTimeout(() => document.getElementById(target)?.scrollIntoView({ behavior: "smooth", block: "start" }), 180);
    },
    [closeChat]
  );

  const inputRef = React.useRef<HTMLInputElement | null>(null);

  // Phones get a bottom sheet, mid-size screens a box that grows out of the button, and wide
  // screens show it in the right sidebar.
  const matches = (query: string) => typeof window !== "undefined" && window.matchMedia(query).matches;
  const phone = matches("(max-width: 639px)");
  const wide = matches("(min-width: 1280px)");
  const hidden = phone ? { y: "100%" } : wide ? { x: "100%" } : { opacity: 0, scale: 0.92, y: 8 };

  // Focus once the panel has settled, so nothing moves under the animation. Not on touch screens,
  // where it would throw the keyboard over the starter questions.
  const focusInput = () => {
    if (isOpen && window.matchMedia("(pointer: fine)").matches) inputRef.current?.focus({ preventScroll: true });
  };

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) closeChat();
      // Cmd/Ctrl + K toggles the assistant.
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (isOpen) closeChat();
        else openChat();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, openChat, closeChat]);

  return (
    <>
      <AnimatePresence>
        {isOpen ? (
          <motion.button
            type="button"
            key="backdrop"
            className="fixed inset-0 z-[59] bg-foreground/10 backdrop-blur-[2px] sm:hidden"
            aria-label="Close chat"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeChat}
          />
        ) : null}
      </AnimatePresence>

      <div
        className="fixed z-[60] bottom-4 right-4 sm:bottom-6 sm:right-6 pb-[env(safe-area-inset-bottom)] flex flex-col items-end [body[data-scroll-locked]_&]:hidden"
        aria-label="Portfolio chat"
      >
        <AnimatePresence>
          {isOpen ? (
            <motion.div
              key="panel"
              // Out of the layout flow, so opening and closing never nudges the button.
              className="fixed inset-x-0 bottom-0 flex flex-col overflow-hidden rounded-t-lg border bg-background shadow-lg h-[min(82dvh,640px)] sm:absolute sm:inset-x-auto sm:bottom-full sm:right-0 sm:mb-3 sm:h-[min(78dvh,640px)] sm:w-[420px] sm:origin-bottom-right sm:rounded-lg xl:fixed xl:bottom-0 xl:right-0 xl:top-0 xl:mb-0 xl:h-auto xl:w-[26rem] xl:rounded-none xl:border-y-0 xl:border-r-0 xl:shadow-none 2xl:w-[36rem]"
              role="dialog"
              aria-modal={!wide}
              aria-labelledby="portfolio-chat-title"
              initial={reduced ? false : hidden}
              animate={{ opacity: 1, scale: 1, x: 0, y: 0, transition: { duration: phone || wide ? 0.32 : 0.22, ease: [0.22, 1, 0.36, 1] } }}
              exit={reduced ? undefined : { ...hidden, transition: { duration: phone || wide ? 0.24 : 0.14, ease: [0.4, 0, 1, 1] } }}
              onAnimationComplete={focusInput}
            >
              <header className="flex shrink-0 items-center justify-between gap-2 border-b px-4 py-3">
                <div className="min-w-0">
                  <h2
                    id="portfolio-chat-title"
                    className="truncate text-sm font-medium text-foreground"
                  >
                    Portfolio assistant
                  </h2>
                  <p className="truncate font-mono text-xs text-muted-foreground">
                    ask me about Anand&apos;s work
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-0.5">
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    onClick={clearChat}
                    aria-label="Clear chat"
                    title="Clear chat"
                  >
                    <RotateCcw className="size-4" />
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    onClick={closeChat}
                    aria-label="Close chat"
                    title="Close"
                  >
                    <X className="size-4" />
                  </Button>
                </div>
              </header>

              <ChatMessageList
                messages={messages}
                showWelcome={showWelcome}
                starterPrompts={starterPrompts}
                busy={isSubmitting}
                scrollRef={scrollRef}
                onSend={sendMessage}
                onRetry={retry}
                onGoto={handleGoto}
              />

              <div className="shrink-0 space-y-2 border-t px-3 py-2.5">
                <form
                  onSubmit={handleSubmit}
                  className="field flex items-center gap-2 py-1 pr-1 focus-within:border-foreground"
                >
                  <input
                    ref={inputRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Ask about projects, skills, hiring…"
                    className="flex-1 min-w-0 bg-transparent text-sm outline-none text-foreground placeholder:text-muted-foreground/70"
                    maxLength={800}
                    aria-label="Message"
                    enterKeyHint="send"
                    autoComplete="off"
                    spellCheck={false}
                    disabled={isSubmitting}
                  />
                  <Button
                    type="submit"
                    size="icon-sm"
                    disabled={!input.trim() || isSubmitting}
                    aria-label="Send message"
                    className="shrink-0"
                  >
                    <Send className="size-4" />
                  </Button>
                </form>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <motion.div whileTap={reduced ? undefined : { scale: 0.94 }} className={isOpen ? "xl:hidden" : undefined}>
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={isOpen ? closeChat : openChat}
            aria-label={isOpen ? "Close portfolio chat" : "Open portfolio chat"}
            aria-expanded={isOpen}
            className="size-10 rounded-full bg-background text-muted-foreground shadow-none hover:text-foreground dark:bg-background dark:hover:bg-muted"
          >
            {isOpen ? (
              <ChevronDown className="size-4" />
            ) : (
              <MessageCircle className="size-4" />
            )}
          </Button>
        </motion.div>
      </div>
    </>
  );
}
