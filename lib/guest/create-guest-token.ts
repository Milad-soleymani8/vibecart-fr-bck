import { randomUUID } from "crypto";

export function createGuestToken() {
  return randomUUID();
}
