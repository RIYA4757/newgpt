"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  IconArrowUp,
  IconPaperclip,
} from "@tabler/icons-react";

interface ChatInputProps {
  onSend: (message: string) => void;
}

export default function ChatInput({ onSend }: ChatInputProps) {
  const [message, setMessage] = useState("");

  const handleSend = () => {
    if (!message.trim()) return;

    onSend(message);
    setMessage("");
  };

  return (
    <div className="border-t bg-background p-4">
      <div className="mx-auto flex max-w-4xl items-end gap-2 rounded-2xl border bg-background p-2 shadow-sm">

        <Button variant="ghost" size="icon">
          <IconPaperclip size={20} />
        </Button>

        <Textarea
          placeholder="Ask anything..."
          className="min-h-[48px] max-h-40 resize-none border-0 shadow-none focus-visible:ring-0"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSend();
            }
          }}
        />

        <Button size="icon" onClick={handleSend}>
          <IconArrowUp size={18} />
        </Button>

      </div>
    </div>
  );
}