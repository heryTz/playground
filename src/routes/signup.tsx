import { createFileRoute } from "@tanstack/react-router";

import { AuthSwitchLink } from "src/components/auth-switch-link";
import { SignupForm } from "src/components/signup-form";
import { authClient } from "src/features/auth/auth-client";
import { redirectIfSignedIn } from "src/features/auth/redirect-if-signed-in";

export const Route = createFileRoute("/signup")({
  beforeLoad: redirectIfSignedIn,
  component: SignupPage,
});

function SignupPage() {
  const navigate = Route.useNavigate();

  return (
    <SignupForm
      onSubmit={async (values) => {
        const { error } = await authClient.signUp.email(values);
        if (error) return error.message ?? "Sign up failed";
        await navigate({ to: "/" });
        return null;
      }}
      footer={
        <AuthSwitchLink
          prompt="Already have an account?"
          to="/login"
          label="Login"
        />
      }
    />
  );
}
