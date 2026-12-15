import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { useState } from "react";

type HomeProps = {
  callSecret: () => Promise<unknown>;
};

export function Home({ callSecret }: HomeProps) {
  const [secret, setSecret] = useState<unknown>(null);
  const [error, setError] = useState<string | null>(null);

  const handleClick = async () => {
    setError(null);
    try {
      setSecret(await callSecret());
    } catch (e) {
      setSecret(null);
      setError((e as Error).message);
    }
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2, py: 3 }}>
      <Typography>Hello world!</Typography>
      <Box>
        <Button variant="contained" onClick={handleClick}>
          Call secured server function
        </Button>
      </Box>
      {secret !== null && (
        <Typography component="pre" sx={{ fontFamily: "monospace" }}>
          {JSON.stringify(secret, null, 2)}
        </Typography>
      )}
      {error && <Typography color="error">{error}</Typography>}
    </Box>
  );
}
