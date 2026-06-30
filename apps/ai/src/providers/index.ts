import { env } from "../config/env.js";
import type { AiProvider } from "./ai-provider.js";
import { MockProvider } from "./mock.provider.js";
import { OllamaProvider } from "./ollama.provider.js";
import { OpenAiProvider } from "./openai.provider.js";

export function createAiProvider(): AiProvider {
  if (env.AI_PROVIDER === "ollama") return new OllamaProvider();
  if (env.AI_PROVIDER === "openai") return new OpenAiProvider();
  return new MockProvider();
}

