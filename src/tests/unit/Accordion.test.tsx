import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Accordion } from "@/components/ui/Accordion/Accordion";

const items = [
  { title: "First", children: <p>First content</p> },
  { title: "Second", children: <p>Second content</p> },
  { title: "Third", children: <p>Third content</p> },
];

describe("Accordion", () => {
  it("renders all triggers", () => {
    render(<Accordion items={items} />);
    expect(screen.getByRole("button", { name: /first/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /second/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /third/i })).toBeInTheDocument();
  });

  it("opens panel when trigger is clicked", async () => {
    const user = userEvent.setup();
    render(<Accordion items={items} />);
    const firstTrigger = screen.getByRole("button", { name: /first/i });
    expect(firstTrigger).toHaveAttribute("aria-expanded", "false");
    await user.click(firstTrigger);
    expect(firstTrigger).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("First content")).toBeVisible();
  });

  it("closes panel when trigger is clicked again", async () => {
    const user = userEvent.setup();
    render(<Accordion items={items} />);
    const firstTrigger = screen.getByRole("button", { name: /first/i });
    await user.click(firstTrigger);
    expect(firstTrigger).toHaveAttribute("aria-expanded", "true");
    await user.click(firstTrigger);
    expect(firstTrigger).toHaveAttribute("aria-expanded", "false");
  });

  it("opens only one panel when allowMultiple is false", async () => {
    const user = userEvent.setup();
    render(<Accordion items={items} allowMultiple={false} />);
    await user.click(screen.getByRole("button", { name: /first/i }));
    await user.click(screen.getByRole("button", { name: /second/i }));
    expect(screen.getByRole("button", { name: /first/i })).toHaveAttribute(
      "aria-expanded",
      "false"
    );
    expect(screen.getByRole("button", { name: /second/i })).toHaveAttribute(
      "aria-expanded",
      "true"
    );
  });

  it("respects defaultOpen", () => {
    render(
      <Accordion
        items={[
          { title: "A", children: <p>A content</p>, defaultOpen: true },
          { title: "B", children: <p>B content</p> },
        ]}
      />
    );
    expect(screen.getByRole("button", { name: /a/i })).toHaveAttribute(
      "aria-expanded",
      "true"
    );
    expect(screen.getByText("A content")).toBeVisible();
  });
});
