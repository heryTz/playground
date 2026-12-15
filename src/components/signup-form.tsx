import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useState } from "react";

type SignupFormProps = {
  onSubmit: (values: {
    name: string;
    email: string;
    password: string;
  }) => Promise<string | null>;
  footer?: React.ReactNode;
};

export function SignupForm({ onSubmit, footer }: SignupFormProps) {
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setPending(true);
    setError(null);
    const message = await onSubmit({
      name: String(form.get("name")),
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
        Sign up
      </Typography>
      {error && <Alert severity="error">{error}</Alert>}
      <TextField
        name="name"
        label="Name"
        autoComplete="name"
        required
        autoFocus
      />
      <TextField
        name="email"
        type="email"
        label="Email"
        autoComplete="email"
        required
      />
      <TextField
        name="password"
        type="password"
        label="Password"
        autoComplete="new-password"
        helperText="At least 8 characters"
        slotProps={{ htmlInput: { minLength: 8 } }}
        required
      />
      <Button type="submit" variant="contained" loading={pending}>
        Sign up
      </Button>
      {footer}
    </Box>
  );
}
