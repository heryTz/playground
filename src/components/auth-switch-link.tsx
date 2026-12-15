import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import { Link as RouterLink } from "@tanstack/react-router";

type AuthSwitchLinkProps = {
  prompt: string;
  to: "/login" | "/signup";
  label: string;
};

export function AuthSwitchLink({ prompt, to, label }: AuthSwitchLinkProps) {
  return (
    <Typography variant="body2" sx={{ textAlign: "center" }}>
      {prompt}{" "}
      <Link component={RouterLink} to={to}>
        {label}
      </Link>
    </Typography>
  );
}
