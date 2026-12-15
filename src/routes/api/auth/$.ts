import { createFileRoute } from "@tanstack/react-router";
import { auth } from "src/features/auth/auth";

export const Route = createFileRoute("/api/auth/$")({
  server: {
    handlers: {
      ANY: ({ request }) => auth.handler(request),
    },
  },
});
