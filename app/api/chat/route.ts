import { openai } from "@ai-sdk/openai";
import { streamText } from "ai";

export async function POST(req: Request) {
  const { message } = await req.json();

  const result = streamText({
    model: openai("gpt-4.1-mini"),
    prompt: message,
  });

  return result.toTextStreamResponse();
}