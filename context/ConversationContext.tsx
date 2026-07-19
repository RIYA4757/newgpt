"use client";

import {
  createContext,
  useContext,
  useState,
  ReactNode,
} from "react";

interface ConversationContextType {
  activeConversationId: string | null;
  setActiveConversationId: React.Dispatch<
    React.SetStateAction<string | null>
  >;
}

const ConversationContext =
  createContext<ConversationContextType | null>(null);

export function ConversationProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [activeConversationId, setActiveConversationId] =
    useState<string | null>(null);

  return (
    <ConversationContext.Provider
      value={{
        activeConversationId,
        setActiveConversationId,
      }}
    >
      {children}
    </ConversationContext.Provider>
  );
}

export function useConversation() {
  const context = useContext(ConversationContext);

  if (!context) {
    throw new Error(
      "useConversation must be used inside ConversationProvider"
    );
  }

  return context;
}