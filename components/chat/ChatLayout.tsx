import Sidebar from "../sidebar/Sidebar";
import ChatArea from "./ChatArea";

export default function ChatLayout() {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <ChatArea />
    </div>
  );
}