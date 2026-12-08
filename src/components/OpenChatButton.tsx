"use client";

import { openChat } from "@/lib/chat-constants";

export default function OpenChatButton({
  prompt,
  label = "Ask AI Setup Advisor",
  className = "btn btn-ghost text-sm",
}: {
  prompt?: string;
  label?: string;
  className?: string;
}) {
  return (
    <button type="button" onClick={() => openChat(prompt)} className={className}>
      {label}
    </button>
  );
}
