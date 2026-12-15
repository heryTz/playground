import { createFileRoute } from "@tanstack/react-router";

import { Home } from "src/components/home";
import { getSecret } from "src/features/secret/secret-api";

export const Route = createFileRoute("/_authenticated/")({
  component: () => <Home callSecret={() => getSecret()} />,
});
