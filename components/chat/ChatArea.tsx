// "use client";
// import { useChat } from "@/hooks/useChat";
// // import { useState } from "react";
// import ChatInput from "./ChatInput";
// import ChatWindow from "./ChatWindow";
// import ChatHeader from "./ChatHeader";


// export default function ChatArea() {
//   const { messages, setMessages } = useChat();
//   return (
//     <main className="flex h-screen flex-1 flex-col">
//       <ChatHeader />
//       {/* <MessageList messages={messages} /> */}
//        <ChatWindow messages={messages} />

//       <ChatInput
//       //   onSend={(message) =>
//       //     // setMessages((prev) => [...prev, message])
//       //       setMessages((prev) => [
//       //        ...prev,
//       //        {
//       //         role: "user",
//       //         content: message,
//       //       },
//       //   ])
//       // }
//       //shows the user's msg instantly
//            onSend={async (message) => {
//             setMessages((prev) => [
//              ...prev,
//             {
//              role: "user",
//              content: message,
//            },
//            ]);

//           const response = await fetch("/api/chat", {
//           method: "POST",
//           headers: {
//              "Content-Type": "application/json",
//           },
//           body: JSON.stringify({
//             message,
//         }),
//       });

//     // const aiReply = await response.text();
//     //for streaming 
//     const reader = response.body?.getReader();
//     if (!reader) return;
//     const decoder = new TextDecoder();   //for byte to string converstion
//     let aiReply = "";
//     setMessages((prev) => [
//       ...prev,
//       {
//         role: "assistant",
//         content: "",
//       },
//     ]);
//     while (true) {
//       const { done, value } = await reader.read();

//       if (done) break;

//       aiReply += decoder.decode(value);
//       setMessages((prev) => {
//         const updated = [...prev];

//         updated[updated.length - 1] = {
//           role: "assistant",
//           content: aiReply,
//       };

//       return updated;
//    });
//     }
//     // setMessages((prev) => [
//     //   ...prev,
//     //  {
//     //    role: "assistant",
//     //    content: aiReply,
//     //  },
//     // ]);
//  }}
//     />
//     </main>
//   );
// }


"use client";

import { useChat } from "@/hooks/useChat";
import ChatHeader from "./ChatHeader";
import ChatInput from "./ChatInput";
import ChatWindow from "./ChatWindow";

export default function ChatArea() {
  const {
    messages,
    sendMessage,
  } = useChat();

  return (
    <main className="flex h-screen flex-1 flex-col">
      <ChatHeader />

      <ChatWindow messages={messages} />

      <ChatInput onSend={sendMessage} />
    </main>
  );
}