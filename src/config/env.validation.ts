import { z } from 'zod';

// All environment variables the app needs
const envSchema = z.object({
  NODE_ENV: z
    .enum(['development', 'test', 'production'])
    .default('development'),
  // Env values are always strings, so coerce "3000" -> 3000
  PORT: z.coerce.number().int().positive().default(3000),
});

// Config type inferred from the schema:
// { NODE_ENV: 'development' | 'test' | 'production'; PORT: number }
export type Env = z.infer<typeof envSchema>;

// Called by Nest on startup with all variables from .env and process.env
export function validate(config: Record<string, unknown>): Env {
  const result = envSchema.safeParse(config);

  if (!result.success) {
    throw new Error(`Invalid environment variables`);
  }

  return result.data;
}
