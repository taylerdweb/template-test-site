import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "@/components/ui/Button/Button";

describe("Button", () => {
  it("renders as button by default", () => {
    render(<Button>Click me</Button>);
    const btn = screen.getByRole("button", { name: /click me/i });
    expect(btn).toBeInTheDocument();
    expect(btn.tagName).toBe("BUTTON");
  });

  it("renders as link when href is provided", () => {
    render(<Button href="/page">Go</Button>);
    const link = screen.getByRole("link", { name: /go/i });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "/page");
  });

  it("calls onClick when clicked", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Click</Button>);
    await user.click(screen.getByRole("button"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("does not call onClick when disabled", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Button onClick={onClick} disabled>
        Click
      </Button>
    );
    await user.click(screen.getByRole("button"));
    expect(onClick).not.toHaveBeenCalled();
  });

  it("renders with variant and size props", () => {
    render(
      <Button variant="secondary" size="sm">
        Small
      </Button>
    );
    expect(screen.getByRole("button", { name: /small/i })).toBeInTheDocument();
  });

  it("shows aria-busy when isLoading", () => {
    render(<Button isLoading>Submit</Button>);
    const btn = screen.getByRole("button");
    expect(btn).toHaveAttribute("aria-busy", "true");
  });
});
