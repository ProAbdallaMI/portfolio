import { describe, expect, it } from "vitest";
import App from "./App";
import { render, screen } from "@testing-library/react";

describe("App rendering", () => {
  it("renders main sections and actions", () => {
    render(<App />);
    expect(screen.getByRole("heading", { level: 1, name: /Abdalla Mohamed/i })).toBeTruthy();
    expect(screen.getByRole("button", { name: /Copy email address/i })).toBeTruthy();
    expect(screen.getByRole("heading", { level: 2, name: /Projects/i })).toBeTruthy();
  });
});
