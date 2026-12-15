import { describe, expect, mock, test } from "bun:test";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { ThemeProvider } from "@mui/material/styles";

import { theme } from "src/theme";
import { SignupForm } from "./signup-form";

function renderForm(onSubmit: Parameters<typeof SignupForm>[0]["onSubmit"]) {
  render(
    <ThemeProvider theme={theme}>
      <SignupForm onSubmit={onSubmit} />
    </ThemeProvider>,
  );
  fireEvent.change(screen.getByLabelText(/Name/), {
    target: { value: "Test" },
  });
  fireEvent.change(screen.getByLabelText(/Email/), {
    target: { value: "test@example.com" },
  });
  fireEvent.change(screen.getByLabelText(/Password/), {
    target: { value: "password123" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Sign up" }));
}

describe("SignupForm", () => {
  test("submits the entered values", async () => {
    const onSubmit = mock(async () => null);
    renderForm(onSubmit);

    await waitFor(() =>
      expect(onSubmit).toHaveBeenCalledWith({
        name: "Test",
        email: "test@example.com",
        password: "password123",
      }),
    );
  });

  test("shows the error returned by onSubmit", async () => {
    renderForm(async () => "User already exists");

    expect(await screen.findByText("User already exists")).toBeInTheDocument();
  });
});
