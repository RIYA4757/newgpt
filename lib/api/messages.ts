export async function saveMessage(
  conversationId: string,
  role: string,
  content: string
) {
  await fetch("/api/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      conversationId,
      role,
      content,
    }),
  });
}

export async function getMessages(conversationId: string) {
  const response = await fetch(
    `/api/messages?conversationId=${conversationId}`
  );

  return response.json();
}