"use client";

import { useEffect, useState } from "react";
import { Conversation } from "@/types/conversation";
import { useConversation } from "@/context/ConversationContext";
import { deleteConversation } from "@/lib/api/conversations";

export function useConversations() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [loading, setLoading] = useState(false);
   //const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
  const {
  activeConversationId,
  setActiveConversationId,
} = useConversation();
  async function loadConversations() {
    setLoading(true);

    const response = await fetch("/api/conversations");
    const data = await response.json();

    setConversations(data);
    setLoading(false);
  }

   async function createConversation() {
  //   await fetch("/api/conversations", {
  //     method: "POST",
  //   });

  //   await loadConversations();
  // }

    const response = await fetch("/api/conversations", {
    method: "POST",
   });

  const conversation = await response.json();
 //await loadConversations();
  setActiveConversationId(conversation.id);
  await loadConversations();
  return conversation;
}
async function removeConversation(id: string) {
  await deleteConversation(id);

  await loadConversations();

  if (activeConversationId === id) {
    setActiveConversationId(null);
  }
}

  useEffect(() => {
    loadConversations();
  }, []);

  return {
    conversations,
    loading,
    createConversation,
    loadConversations,
    removeConversation,
    activeConversationId,
    setActiveConversationId,
  };
}