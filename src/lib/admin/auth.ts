import { cookies } from "next/headers";

export const ADMIN_COOKIE = "relife_admin_session";

export function getAdminPassword(): string {
  return process.env.ADMIN_PASSWORD || "admin123";
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const jar = await cookies();
  const token = jar.get(ADMIN_COOKIE)?.value;
  return token === getAdminPassword();
}

export function verifyPassword(input: string): boolean {
  return input === getAdminPassword();
}
