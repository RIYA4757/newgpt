// import { Message } from "@/types/message";
// import ReactMarkdown from "react-markdown";
// interface MessageListProps {
//   messages: Message[];
// }

// export default function MessageList({ messages }: MessageListProps) {
//   return (
//     <div className="flex-1 overflow-y-auto p-6">
//       {messages.length === 0 ? (
//         <p className="text-center text-muted-foreground">
//           How can I help you today?
//         </p>
//       ) : (
//         <div className="space-y-4">
//           {messages.map((message, index) => (
//             <div
//               key={index}
//               className="ml-auto max-w-xl rounded-lg bg-black px-4 py-3 text-white"
//             >
//               {/* {message.content} */}
//               {message.role === "assistant" ? (
//                 <ReactMarkdown>{message.content}</ReactMarkdown>
//               ) : (
//                 <p>{message.content}</p>
//             )}
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }





import ChatMessage from "./ChatMessage";
import { Message } from "@/types/message";

interface Props {
  messages: Message[];
}

export default function ChatWindow({ messages }: Props) {
  return (
    <div className="flex-1 overflow-y-auto p-6">
      <div className="mx-auto flex max-w-4xl flex-col gap-6">
        {messages.length === 0 ? (
          <p className="text-center text-zinc-500">
            How can I help you today?
          </p>
        ) : (
          messages.map((message, index) => (
            <ChatMessage
              key={index}
              message={message}
            />
          ))
        )}
      </div>
    </div>
  );
}