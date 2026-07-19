"use client";

//import { useState } from "react";
import { Message } from "@/types/message";
import { useEffect, useState } from "react";
import { useConversation } from "@/context/ConversationContext";
import { getMessages } from "@/lib/api/messages";
import { saveMessage  } from "@/lib/api/messages";
import { updateConversationTitle } from "@/lib/api/conversations";
import { createConversation } from "@/lib/api/conversations";
import { idea } from "react-syntax-highlighter/dist/cjs/styles/hljs";


export function useChat() {
  const [messages, setMessages] =useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  // const { activeConversationId } = useConversation();
  const {
  activeConversationId,
  setActiveConversationId,
} = useConversation();

  async function loadMessages(conversationId?: string) {
    const id = conversationId ?? activeConversationId;
    if (!id) {
    setMessages([]);
    return;
  }

  const data = await getMessages(id);
  setMessages(data);
}
useEffect(() => {
  loadMessages();
}, [activeConversationId]);

  async function sendMessage(message: string) {
    if (!message.trim()) return;
    // if (!activeConversationId) return;
    let conversationId = activeConversationId;

    if (!conversationId) {
       const conversation = await createConversation();
       conversationId = conversation.id;
       setActiveConversationId(conversationId);
      //  await new Promise((resolve) => setTimeout(resolve, 100));
    }
    if (!conversationId) {
      return;
    }

    setLoading(true);
    // Adds user's message....
    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        content: message,
      },
    ]);
    await saveMessage(
      conversationId,
      "user",
      message
    );
    if (messages.length === 0) {
      await updateConversationTitle(
        conversationId,
        message.length > 40
          ? message.substring(0, 40) + "..."
          : message
      );
    }

// await loadMessages(conversationId);

    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message,
      }),
    });

    const reader = response.body?.getReader();

    if (!reader) {
      setLoading(false);
      return;
    }

    const decoder = new TextDecoder();

    let aiReply = "";

    setMessages((prev) => [
      ...prev,
      {
        role: "assistant",
        content: "",
      },
    ]);

    while (true) {
      const { done, value } = await reader.read();

      if (done) break;

      aiReply += decoder.decode(value);

      setMessages((prev) => {
        const updated = [...prev];

        updated[updated.length - 1] = {
          role: "assistant",
          content: aiReply,
        };

        return updated;
      });
    }
    await saveMessage(
      conversationId,
        "assistant",
        aiReply
    );

    await loadMessages(conversationId);

    setLoading(false);
  }

  return {
    messages,
    loading,
    sendMessage,
    loadMessages,
    
  };
}