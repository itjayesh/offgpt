import OpenAI from "openai";

export const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export const OPENAI_MODELS = [
  { id: "gpt-4-turbo-preview", name: "GPT-4 Turbo", provider: "openai" },
  { id: "gpt-4", name: "GPT-4", provider: "openai" },
  { id: "gpt-3.5-turbo", name: "GPT-3.5 Turbo", provider: "openai" },
] as const;

export async function streamOpenAIResponse(
  messages: Array<{ role: "user" | "assistant" | "system"; content: string }>,
  model: string = "gpt-4-turbo-preview"
) {
  const stream = await openai.chat.completions.create({
    model,
    messages,
    stream: true,
    temperature: 0.7,
    max_tokens: 2000,
  });

  return stream;
}
