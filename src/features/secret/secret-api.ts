import { createServerFn } from "@tanstack/react-start";
import { authMiddleware } from "src/features/auth/auth-middleware";

export const getSecret = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .handler(({ context }) => ({
    userId: context.userId,
    serverTime: new Date().toISOString(),
  }));
