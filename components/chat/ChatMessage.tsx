"use client";

import { Message } from "@/types/message";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

interface ChatMessageProps {
  message: Message;
}

export default function ChatMessage({
  message,
}: ChatMessageProps) {
  const isUser = message.role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-3xl rounded-2xl px-5 py-3 ${
          isUser
            ? "bg-blue-600 text-white"
            : "bg-zinc-900 text-white"
        }`}
      >
        {isUser ? (
          <p className="whitespace-pre-wrap">{message.content}</p>
        ) : (
          <div className="prose prose-invert max-w-none">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                code({ className, children }) {
                  const match = /language-(\w+)/.exec(className || "");

                  if (match) {
                    return (
                      <SyntaxHighlighter
                          language={match[1]}
                          style={oneDark as any}
                          PreTag="div"
                        >
                        {String(children).replace(/\n$/, "")}
                      </SyntaxHighlighter>
              );
       } 

      return (
        <code className="rounded bg-zinc-800 px-1 py-0.5">
          {children}
        </code>
      );
    },
  }}
       >
        {message.content}
          </ReactMarkdown>
          </div>
        )}
      </div>
    </div>
  );
}