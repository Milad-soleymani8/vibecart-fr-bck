import { z } from "zod";

export const upsertSiteSettingSchema = z.object({
  value: z.string(),
  description: z.string().trim().optional(),
});

export type UpsertSiteSettingInput = z.infer<typeof upsertSiteSettingSchema>;
