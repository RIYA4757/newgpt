"use client";

import SidebarHeader from "./SidebarHeader";
import SidebarHistory from "./SidebarHistory";
import SidebarFooter from "./SidebarFooter";
import { useConversations } from "@/hooks/useConversations";

export default function Sidebar() {
  const conversationState = useConversations();

  return (
    <aside className="flex w-72 flex-col border-r bg-zinc-50 dark:bg-zinc-950">
      <SidebarHeader {...conversationState} />
      <SidebarHistory {...conversationState} />
      <SidebarFooter />
    </aside>
  );
}