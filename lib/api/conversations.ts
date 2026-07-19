export async function createConversation() {
  const response = await fetch("/api/conversations", {
    method: "POST",
  });

  return response.json();
}

export async function updateConversationTitle(
  id: string,
  title: string
) {
  await fetch("/api/conversations", {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      id,
      title,
    }),
  });
}
export async function deleteConversation(id: string) {
  await fetch("/api/conversations", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      id,
    }),
  });
}