import "dotenv/config";
import { z } from "zod";

const EnvSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().int().positive().default(3344),
  HOST: z.string().default("0.0.0.0"),
  AI_PROVIDER: z.enum(["mock", "ollama", "openai"]).default("mock"),
  OLLAMA_BASE_URL: z.string().url().default("http://localhost:11434"),
  AI_MODEL: z.string().default("qwen2.5:3b-instruct"),
  EMBEDDING_MODEL: z.string().default("nomic-embed-text"),
  BACKEND_API_URL: z.string().url().default("http://localhost:8000/api")
});

export const env = EnvSchema.parse(process.env);

