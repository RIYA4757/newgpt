"use client";

import { Button } from "@/components/ui/button";
import { IconPlus } from "@tabler/icons-react";

interface SidebarHeaderProps {
  createConversation: () => Promise<void>;
}

export default function SidebarHeader({
  createConversation,
}: SidebarHeaderProps) {
  return (
    <div className="border-b p-4">
      <Button
        className="w-full justify-start gap-2"
        onClick={createConversation}
      >
        <IconPlus size={18} />
        New Chat
      </Button>
    </div>
  );
}