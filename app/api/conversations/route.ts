import { prisma } from "@/lib/prisma";

export async function GET() {
  const conversations = await prisma.conversation.findMany({
    orderBy: {
      updatedAt: "desc",
    },
  });

  return Response.json(conversations);
}

export async function POST() {
  const conversation = await prisma.conversation.create({
    data: {
      title: "New Chat",
    },
  });

  return Response.json(conversation);
}

export async function PATCH(req: Request) {
  const { id, title } = await req.json();

  const conversation = await prisma.conversation.update({
    where: {
      id,
    },
    data: {
      title,
    },
  });

  return Response.json(conversation);
}
export async function DELETE(req: Request) {
  const { id } = await req.json();

  await prisma.conversation.delete({
    where: {
      id,
    },
  });

  return Response.json({
    success: true,
  });
}