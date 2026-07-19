import { IconUserCircle } from "@tabler/icons-react";

export default function SidebarFooter() {
  return (
    <div className="border-t p-4">
      <button className="flex w-full items-center gap-3 rounded-lg p-2 transition hover:bg-zinc-200 dark:hover:bg-zinc-800">
        <IconUserCircle size={22} />

        <span>Riya</span>
      </button>
    </div>
  );
}