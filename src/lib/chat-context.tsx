"use client";

import * as React from "react";
import { flushSync } from "react-dom";

/** The id of the assistant's message box. */
export const CHAT_INPUT_ID = "chat-input";

type ChatContextValue = {
  isOpen: boolean;
  openChat: () => void;
  closeChat: () => void;
  toggleChat: () => void;
};

const ChatContext = React.createContext<ChatContextValue | null>(null);

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = React.useState(false);

  // Phones raise the keyboard only for a focus made during the tap itself, so the panel is put on
  // the page at once and its box focused before the handler returns.
  const openChat = React.useCallback(() => {
    flushSync(() => setIsOpen(true));
    document.getElementById(CHAT_INPUT_ID)?.focus({ preventScroll: true });
  }, []);
  const closeChat = React.useCallback(() => setIsOpen(false), []);
  const toggleChat = React.useCallback(() => setIsOpen((o) => !o), []);

  const value = React.useMemo(
    () => ({ isOpen, openChat, closeChat, toggleChat }),
    [isOpen, openChat, closeChat, toggleChat]
  );

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}

export function useChat() {
  const ctx = React.useContext(ChatContext);
  if (!ctx) {
    throw new Error("useChat must be used within ChatProvider");
  }
  return ctx;
}
