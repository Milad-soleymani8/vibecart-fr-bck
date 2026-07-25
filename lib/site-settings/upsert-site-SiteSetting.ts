import { prisma } from "@/lib/prisma";
import type { UpsertSiteSettingInput } from "@/lib/validations/site-setting";

export async function upsertSiteSetting(
  key: string,
  data: UpsertSiteSettingInput,
) {
  return prisma.siteSetting.upsert({
    where: { key },
    update: data,
    create: { key, ...data },
  });
}
