import { createFileRoute } from "@tanstack/react-router";

import { AuthSwitchLink } from "src/components/auth-switch-link";
import { LoginForm } from "src/components/login-form";
import { authClient } from "src/features/auth/auth-client";
import { redirectIfSignedIn } from "src/features/auth/redirect-if-signed-in";

export const Route = createFileRoute("/login")({
  beforeLoad: redirectIfSignedIn,
  component: LoginPage,
});

function LoginPage() {
  const navigate = Route.useNavigate();

  return (
    <LoginForm
      onSubmit={async ({ email, password }) => {
        const { error } = await authClient.signIn.email({ email, password });
        if (error) return error.message ?? "Login failed";
        await navigate({ to: "/" });
        return null;
      }}
      footer={
        <AuthSwitchLink
          prompt="Don't have an account?"
          to="/signup"
          label="Sign up"
        />
      }
    />
  );
}
