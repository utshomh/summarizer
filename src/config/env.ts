import { z } from "zod";

const envSchema = z.object({
  DISCORD_TOKEN: z.string().min(1),
  DISCORD_APP_ID: z.string().min(1),

  GROQ_API_KEY: z.string().min(1),
  GROQ_API_MODEL: z.string().min(1),

  MIN_SUMMARY_MESSAGE: z.coerce.number(),
  MAX_SUMMARY_MESSAGE: z.coerce.number(),
  MAX_SUMMARY_CHARS: z.coerce.number(),
});

export const env = z.parse(envSchema, process.env);
