import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const { conversationId, role, content } = await req.json();

  const message = await prisma.message.create({
    data: {
      conversationId,
      role,
      content,
    },
  });

  return Response.json(message);
}
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);

  const conversationId = searchParams.get("conversationId");

  if (!conversationId) {
    return Response.json([], { status: 200 });
  }

  const messages = await prisma.message.findMany({
    where: {
      conversationId,
    },
    orderBy: {
      createdAt: "asc",
    },
  });

  return Response.json(messages);
}