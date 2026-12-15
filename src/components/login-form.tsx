import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useState } from "react";

type LoginFormProps = {
  onSubmit: (credentials: {
    email: string;
    password: string;
  }) => Promise<string | null>;
  footer?: React.ReactNode;
};

export function LoginForm({ onSubmit, footer }: LoginFormProps) {
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setPending(true);
    setError(null);
    const message = await onSubmit({
      email: String(form.get("email")),
      password: String(form.get("password")),
    });
    setPending(false);
    setError(message);
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 2,
        maxWidth: 360,
        mx: "auto",
        mt: 8,
      }}
    >
      <Typography variant="h5" component="h1">
        Login
      </Typography>
      {error && <Alert severity="error">{error}</Alert>}
      <TextField
        name="email"
        type="email"
        label="Email"
        autoComplete="email"
        required
        autoFocus
      />
      <TextField
        name="password"
        type="password"
        label="Password"
        autoComplete="current-password"
        required
      />
      <Button type="submit" variant="contained" loading={pending}>
        Login
      </Button>
      {footer}
    </Box>
  );
}
