import { z } from "zod";

export function formatZodError(error: z.ZodError) {
  return z.flattenError(error).fieldErrors;
}
