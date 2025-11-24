import Anthropic from "@anthropic-ai/sdk";

export const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export const ANTHROPIC_MODELS = [
  { id: "claude-3-opus-20240229", name: "Claude 3 Opus", provider: "anthropic" },
  { id: "claude-3-sonnet-20240229", name: "Claude 3 Sonnet", provider: "anthropic" },
  { id: "claude-3-haiku-20240307", name: "Claude 3 Haiku", provider: "anthropic" },
] as const;

export async function streamAnthropicResponse(
  messages: Array<{ role: "user" | "assistant"; content: string }>,
  model: string = "claude-3-sonnet-20240229"
) {
  // Anthropic requires separating system messages
  const systemMessage = messages.find((m) => m.role === "system")?.content;
  const conversationMessages = messages.filter((m) => m.role !== "system");

  const stream = await anthropic.messages.stream({
    model,
    max_tokens: 2000,
    messages: conversationMessages.map((m) => ({
      role: m.role,
      content: m.content,
    })),
    ...(systemMessage && { system: systemMessage }),
  });

  return stream;
}
