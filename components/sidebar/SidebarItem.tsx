import { IconMessage, IconTrash  } from "@tabler/icons-react";
import React from "react";

interface SidebarItemProps { 
  id: string;
  title: string;
  activeConversationId: string | null;

  setActiveConversationId: React.Dispatch<
    React.SetStateAction<string | null>
  >;
    removeConversation: (id: string) => Promise<void>;

}
export default function SidebarItem({ id, title, activeConversationId, setActiveConversationId, removeConversation }: SidebarItemProps) {
  return (
  <div className="group flex items-center gap-2">
    <button
      onClick={() => setActiveConversationId(id)}
      className={`flex-1 rounded-lg px-3 py-2 text-left transition-colors ${
        activeConversationId === id
          ? "bg-zinc-800 text-white"
          : "hover:bg-zinc-100 dark:hover:bg-zinc-900"
      }`}
    >
      {title}
    </button>

    <button
      onClick={(e) => {
        e.stopPropagation();
        removeConversation(id);
      }}
      className="opacity-0 transition-opacity group-hover:opacity-100"
    >
      <IconTrash size={16} />
    </button>
  </div>
);
}