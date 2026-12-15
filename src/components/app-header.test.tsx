import { describe, expect, mock, test } from "bun:test";
import { fireEvent, render, screen } from "@testing-library/react";
import { ThemeProvider } from "@mui/material/styles";

import { theme } from "src/theme";
import { AppHeader } from "./app-header";

function renderHeader(props: Partial<Parameters<typeof AppHeader>[0]> = {}) {
  const onLogout = mock();
  render(
    <ThemeProvider theme={theme}>
      <AppHeader email="john.doe@yopmail.fr" onLogout={onLogout} {...props} />
    </ThemeProvider>,
  );
  return { onLogout };
}

describe("AppHeader", () => {
  test("welcomes the user by name when there is one", () => {
    renderHeader({ name: "John Doe" });

    expect(screen.getByText("Welcome back,")).toBeInTheDocument();
    expect(screen.getByText("John Doe")).toBeInTheDocument();
    expect(screen.queryByText("john.doe@yopmail.fr")).not.toBeInTheDocument();
  });

  test("falls back to the email when the name is blank", () => {
    renderHeader({ name: "  " });

    expect(screen.getByText("john.doe@yopmail.fr")).toBeInTheDocument();
  });

  test("logs out on click", () => {
    const { onLogout } = renderHeader();

    fireEvent.click(screen.getByRole("button", { name: "Logout" }));
    expect(onLogout).toHaveBeenCalledTimes(1);
  });
});
