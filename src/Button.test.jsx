import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import Button from "./Button";

describe("Button Component", () => {
  it("renders correct label", () => {
    render(<Button label="Click Me" />);
    expect(
      screen.getByRole("button", { name: "Click Me" }),
    ).toBeInTheDocument();
  });

  it("calls onClick when clicked", async () => {
    const handleClick = vi.fn();
    const user = userEvent.setup();

    render(<Button label="Click" onClick={handleClick} />);
    await user.click(screen.getByRole("button", { name: "Click" }));

    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
