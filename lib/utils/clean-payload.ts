export function cleanPayload<T extends Record<string, unknown>>(data: T): T {
  const cleaned = { ...data };

  for (const key in cleaned) {
    if (cleaned[key] === null || cleaned[key] === "") {
      delete cleaned[key];
    }
  }

  return cleaned;
}
