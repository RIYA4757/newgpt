import ThemeToggle from "@/components/ThemeToggle";

export default function ChatHeader() {
  return (
    <header className="flex h-16 items-center justify-between border-b px-6">
      <div>
        <h1 className="text-lg font-semibold">ChaiGPT</h1>
        <p className="text-xs text-muted-foreground">
          AI SDK 7 • GPT-4.1 Mini
        </p>
      </div>

      <ThemeToggle />
    </header>
  );
}