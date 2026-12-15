import LogoutIcon from "@mui/icons-material/Logout";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";

type AppHeaderProps = {
  name?: string | null;
  email: string;
  onLogout: () => void;
};

export function AppHeader({ name, email, onLogout }: AppHeaderProps) {
  const displayName = name?.trim() || email;

  return (
    <Box
      component="header"
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        py: 2,
        borderBottom: 1,
        borderColor: "divider",
      }}
    >
      <Box
        sx={{ display: "flex", alignItems: "center", gap: 1.5, minWidth: 0 }}
      >
        <Avatar sx={{ width: 36, height: 36, bgcolor: "primary.main" }}>
          {displayName.charAt(0).toUpperCase()}
        </Avatar>
        <Box sx={{ minWidth: 0 }}>
          <Typography
            variant="body2"
            sx={{ color: "text.secondary", lineHeight: 1.2 }}
          >
            Welcome back,
          </Typography>
          <Typography noWrap sx={{ fontWeight: 700, lineHeight: 1.3 }}>
            {displayName}
          </Typography>
        </Box>
      </Box>
      <Tooltip title="Logout">
        <IconButton aria-label="Logout" onClick={onLogout}>
          <LogoutIcon />
        </IconButton>
      </Tooltip>
    </Box>
  );
}
