import { Button } from "@/components/ui/button";
import { ModeToggle } from "./theme-toggle";

export const Navigation = () => {
  return (
    <nav className="w-full border-b border-[var(--foreground)]/10">
      <div className="flex container h-16 items-center justify-between px-4 mx-auto">
        <div className="text-xl font-semibold">RAG Chatbot</div>
        <ModeToggle />
      </div>
    </nav>
  );
};
