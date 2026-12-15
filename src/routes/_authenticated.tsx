import { createFileRoute, Outlet, useRouter } from "@tanstack/react-router";

import { AppHeader } from "src/components/app-header";
import { authClient } from "src/features/auth/auth-client";
import { ensureSession } from "src/features/auth/ensure-session";

export const Route = createFileRoute("/_authenticated")({
  beforeLoad: async () => ({ session: await ensureSession() }),
  component: AuthenticatedLayout,
});

function AuthenticatedLayout() {
  const { session } = Route.useRouteContext();
  const router = useRouter();

  const handleLogout = async () => {
    const { error } = await authClient.signOut();
    if (!error) {
      await router.navigate({ to: "/login" });
    }
  };

  return (
    <>
      <AppHeader
        name={session.user.name}
        email={session.user.email}
        onLogout={handleLogout}
      />
      <Outlet />
    </>
  );
}
