"use client";

import * as React from "react";
import {
  ChevronDown,
  RotateCcw,
  Send,
  X,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { CHAT_INPUT_ID, useChat } from "@/lib/chat-context";
import { Button } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";
import { AskIcon } from "@/components/ai/ask-icon";
import { ChatMessageList } from "@/components/ai/chat-message-list";
import { usePortfolioChat } from "@/components/ai/use-portfolio-chat";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useVisibleArea } from "@/hooks/use-visible-area";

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

  const inputRef = React.useRef<HTMLTextAreaElement | null>(null);

  // Phones get the whole screen, mid-size screens a box that grows out of the button, and wide
  // screens show it in the right sidebar, rising from the input docked there.
  const matches = (query: string) => typeof window !== "undefined" && window.matchMedia(query).matches;
  const phone = matches("(max-width: 639px)");
  const wide = matches("(min-width: 1280px)");
  const hidden = phone || wide ? { opacity: 0, y: 24 } : { opacity: 0, scale: 0.92, y: 8 };

  // openChat focuses the box itself; this covers a panel that was not yet on the page then.
  const focusInput = () => {
    if (isOpen) inputRef.current?.focus({ preventScroll: true });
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

  // On phones the panel follows the keyboard, and the page behind it holds still.
  const area = useVisibleArea(isOpen && phone);
  React.useEffect(() => {
    if (!isOpen || !window.matchMedia("(max-width: 639px)").matches) return;
    const y = window.scrollY;
    const { style } = document.body;
    Object.assign(style, { position: "fixed", top: `-${y}px`, left: "0", right: "0" });
    return () => {
      Object.assign(style, { position: "", top: "", left: "", right: "" });
      window.scrollTo({ top: y, behavior: "instant" });
    };
  }, [isOpen]);
  // A shorter panel (keyboard up) still shows the latest message.
  React.useEffect(() => {
    scrollRef.current?.scrollTo({ top: showWelcome ? 0 : scrollRef.current.scrollHeight });
  }, [area?.height, scrollRef, showWelcome]);

  return (
    <>
      {/* wide screens: no floating button, just a prompt at the foot of the sidebar that opens the assistant */}
      <div className="fixed bottom-0 right-0 z-40 hidden w-[26rem] border-l border-t bg-background px-8 py-4 xl:block 2xl:w-[36rem] 2xl:px-12">
        <button
          type="button"
          onClick={openChat}
          className="ai-edge flex w-full cursor-pointer items-center justify-between gap-3 rounded-md px-3 py-2 text-left text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <span className="flex items-center gap-2">
            <AskIcon className="size-4 text-foreground" />
            Ask AI about my work…
          </span>
          <span className="font-mono text-xs">⌘K</span>
        </button>
      </div>

      <div
        className="fixed z-[60] bottom-4 right-4 sm:bottom-6 sm:right-6 pb-[env(safe-area-inset-bottom)] flex flex-col items-end [body[data-scroll-locked]_&]:hidden"
        aria-label="Portfolio chat"
      >
        {/* Phones: a solid screen behind the panel, so the page never shows while the keyboard moves. */}
        <AnimatePresence>
          {isOpen ? (
            <motion.div
              key="cover"
              aria-hidden
              className="fixed inset-x-0 -bottom-[100vh] -top-[100vh] touch-none bg-background sm:hidden"
              // Fades with the panel. Gone at once on close.
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { duration: reduced ? 0 : 0.22 } }}
              exit={{ opacity: 0, transition: { duration: 0 } }}
            />
          ) : null}
        </AnimatePresence>
        <AnimatePresence>
          {isOpen ? (
            <motion.div
              key="panel"
              // Out of the layout flow, so opening and closing never nudges the button.
              style={phone && area ? { top: area.top, height: area.height } : undefined}
              className="fixed inset-x-0 top-0 flex h-dvh flex-col overflow-hidden bg-background sm:border sm:shadow-lg sm:absolute sm:inset-x-auto sm:top-auto sm:bottom-full sm:right-0 sm:mb-3 sm:h-[min(78dvh,640px)] sm:w-[420px] sm:origin-bottom-right sm:rounded-lg xl:fixed xl:bottom-0 xl:right-0 xl:top-0 xl:mb-0 xl:h-auto xl:w-[26rem] xl:rounded-none xl:border-y-0 xl:border-r-0 xl:shadow-none 2xl:w-[36rem]"
              role="dialog"
              // A tap anywhere but the composer puts the keyboard away. (iOS does not always do it itself;
              // a scroll is not a click, so reading back through the answers leaves it up.)
              onClick={(e) => phone && !(e.target as Element).closest("form") && inputRef.current?.blur()}
              aria-modal={!wide}
              aria-labelledby="portfolio-chat-title"
              initial={reduced ? false : hidden}
              animate={{ opacity: 1, scale: 1, y: 0, transition: { duration: 0.22, ease: [0.22, 1, 0.36, 1] } }}
              exit={reduced ? undefined : { ...hidden, transition: { duration: 0.14, ease: [0.4, 0, 1, 1] } }}
              onAnimationComplete={focusInput}
            >
              <header className="flex shrink-0 items-center justify-between gap-2 border-b px-4 py-3 max-sm:pt-[max(0.75rem,env(safe-area-inset-top))]">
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
                  <Tooltip label="Clear chat">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      onClick={clearChat}
                      aria-label="Clear chat"
                    >
                      <RotateCcw className="size-4" />
                    </Button>
                  </Tooltip>
                  <Tooltip label="Back to the project">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      onClick={closeChat}
                      aria-label="Close chat"
                    >
                      <X className="size-4" />
                    </Button>
                  </Tooltip>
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

              <div className="shrink-0 space-y-2 border-t px-3 py-2.5 max-sm:pb-[max(0.625rem,env(safe-area-inset-bottom))]">
                <form
                  onSubmit={handleSubmit}
                  // Tapping Send (even while it is off) must not take focus, or the keyboard closes.
                  onMouseDown={(e) => e.target !== inputRef.current && e.preventDefault()}
                  className="field flex items-center gap-2 py-1 pr-1 focus-within:border-foreground"
                >
                  {/* A textarea, not an input: phones offer to fill passwords and cards into inputs. */}
                  <textarea
                    id={CHAT_INPUT_ID}
                    ref={inputRef}
                    rows={1}
                    name="chat-message"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                      // Enter sends, as it did in a one-line box; Shift+Enter starts a new line.
                      if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                        e.preventDefault();
                        e.currentTarget.form?.requestSubmit();
                      } else handleKeyDown(e);
                    }}
                    placeholder="Ask about my work…"
                    className="field-sizing-content max-h-24 flex-1 min-w-0 resize-none bg-transparent text-base sm:text-sm outline-none text-foreground placeholder:text-muted-foreground/70"
                    maxLength={800}
                    aria-label="Message"
                    enterKeyHint="send"
                    data-1p-ignore
                    data-lpignore="true"
                    autoComplete="off"
                    spellCheck={false}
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

        <motion.div whileTap={reduced ? undefined : { scale: 0.94 }} className="hidden lg:block xl:hidden">
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={isOpen ? closeChat : openChat}
            aria-label={isOpen ? "Close portfolio chat" : "Open portfolio chat"}
            aria-expanded={isOpen}
            className="ai-edge size-10 rounded-full text-muted-foreground hover:text-foreground"
          >
            {isOpen ? (
              <ChevronDown className="size-4" />
            ) : (
              <AskIcon className="size-[1.125rem]" />
            )}
          </Button>
        </motion.div>
      </div>
    </>
  );
}
