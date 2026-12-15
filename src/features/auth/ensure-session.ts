import { redirect } from "@tanstack/react-router";
import { getSession } from "./get-session";

export async function ensureSession() {
  const session = await getSession();

  if (!session) {
    throw redirect({ to: "/login" });
  }

  return session;
}
