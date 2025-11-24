import { OPENAI_MODELS } from "./openai";
import { ANTHROPIC_MODELS } from "./anthropic";

export const ALL_MODELS = [...OPENAI_MODELS, ...ANTHROPIC_MODELS];

export type AIProvider = "openai" | "anthropic";

export interface AIMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

export function getProviderFromModel(modelId: string): AIProvider {
  const model = ALL_MODELS.find((m) => m.id === modelId);
  return model?.provider || "openai";
}

export * from "./openai";
export * from "./anthropic";
