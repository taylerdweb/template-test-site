import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Modal } from "@/components/ui/Modal/Modal";

describe("Modal", () => {
  const defaultProps = {
    open: true,
    onClose: vi.fn(),
    title: "Modal title",
    children: <p>Modal body</p>,
  };

  beforeEach(() => {
    defaultProps.onClose.mockClear();
  });

  it("renders when open", () => {
    render(<Modal {...defaultProps} />);
    expect(screen.getByRole("dialog", { name: /modal title/i })).toBeInTheDocument();
    expect(screen.getByText("Modal body")).toBeInTheDocument();
  });

  it("does not render when closed", () => {
    render(<Modal {...defaultProps} open={false} />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("has aria-modal and title", () => {
    render(<Modal {...defaultProps} />);
    const dialog = screen.getByRole("dialog");
    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(dialog).toHaveAttribute("aria-labelledby");
  });

  it("calls onClose when Escape is pressed", () => {
    render(<Modal {...defaultProps} closeOnEsc />);
    const dialog = screen.getByRole("dialog");
    fireEvent.keyDown(dialog, { key: "Escape" });
    expect(defaultProps.onClose).toHaveBeenCalledTimes(1);
  });

  it("does not call onClose when closeOnEsc is false", () => {
    render(<Modal {...defaultProps} closeOnEsc={false} />);
    const dialog = screen.getByRole("dialog");
    fireEvent.keyDown(dialog, { key: "Escape" });
    expect(defaultProps.onClose).not.toHaveBeenCalled();
  });
});
