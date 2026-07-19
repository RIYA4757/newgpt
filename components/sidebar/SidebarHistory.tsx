"use client";

import { Conversation } from "@/types/conversation";
import SidebarItem from "./SidebarItem";
import React from "react";

interface SidebarHistoryProps {
  conversations: Conversation[];
  loading: boolean;
  activeConversationId: string | null;
  setActiveConversationId: React.Dispatch<
  React.SetStateAction<string | null>
  >;
  removeConversation: (id: string) => Promise<void>;
}

export default function SidebarHistory({
  conversations,
  loading,
  activeConversationId,
  setActiveConversationId,
  removeConversation,
}: SidebarHistoryProps) {
  if (loading) {
    return <div className="flex-1 p-4">Loading...</div>;
  }

  return (
    <div className="flex-1 overflow-y-auto space-y-1 p-3">
      <p className="mb-2 px-2 text-xs font-semibold uppercase text-zinc-500">
        Today
      </p>

      {/* {conversations.map((conversation) => (
        <SidebarItem
          key={conversation.id}
          title={conversation.title}
        />
      ))} */}
      {conversations.length === 0 ? (
  <p className="px-2 text-sm text-muted-foreground">
    No conversations yet
  </p>
) : (
  conversations.map((conversation) => (
    <SidebarItem
     key={conversation.id}
     id={conversation.id}
     title={conversation.title}
     activeConversationId={activeConversationId}
     setActiveConversationId={setActiveConversationId}
     removeConversation={removeConversation}
    />
  ))
)}
    </div>
  );
}