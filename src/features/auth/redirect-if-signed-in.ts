import { redirect } from "@tanstack/react-router";
import { getSession } from "./get-session";

export async function redirectIfSignedIn() {
  if (await getSession()) {
    throw redirect({ to: "/" });
  }
}
