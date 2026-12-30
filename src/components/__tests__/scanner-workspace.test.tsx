import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ScannerWorkspace } from "@/components/scanner/scanner-workspace";

vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(),
}));

describe("ScannerWorkspace UI & Accessibility", () => {
  it("renders accessible tabs and switches between Message, URL, and Email", () => {
    render(<ScannerWorkspace />);
    const messageTab = screen.getByRole("tab", { name: /message/i });
    const urlTab = screen.getByRole("tab", { name: /url/i });
    const emailTab = screen.getByRole("tab", { name: /email/i });

    expect(messageTab).toHaveAttribute("aria-selected", "true");
    fireEvent.click(urlTab);
    expect(urlTab).toHaveAttribute("aria-selected", "true");
    expect(screen.getByLabelText(/enter suspicious url/i)).toBeInTheDocument();

    fireEvent.click(emailTab);
    expect(emailTab).toHaveAttribute("aria-selected", "true");
    expect(screen.getByLabelText(/email subject/i)).toBeInTheDocument();
  });

  it("shows accessible validation error on empty submission", () => {
    render(<ScannerWorkspace />);
    fireEvent.click(screen.getByRole("button", { name: /analyze message/i }));
    expect(screen.getByRole("alert")).toHaveTextContent(
      /please paste a message/i
    );
  });

  it("renders Critical Safety Warning and Risk Report for OTP scam", () => {
    render(<ScannerWorkspace />);
    const textarea = screen.getByLabelText(/suspicious message content/i);
    fireEvent.change(textarea, {
      target: {
        value:
          "Your SBI account will be blocked today. Share your OTP immediately.",
      },
    });
    fireEvent.click(screen.getByRole("button", { name: /analyze message/i }));

    expect(
      screen.getByText(/critical safety warning — do not share credentials/i)
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /detected warning signs/i })
    ).toBeInTheDocument();
  });

  it("safely renders XSS payloads as plain text without HTML injection", () => {
    render(<ScannerWorkspace />);
    fireEvent.click(screen.getByRole("tab", { name: /url/i }));
    const input = screen.getByLabelText(/enter suspicious url/i);
    fireEvent.change(input, {
      target: { value: "https://example.com/?q=<script>alert(1)</script>" },
    });
    fireEvent.click(screen.getByRole("button", { name: /analyze url/i }));

    expect(document.querySelector("script")).toBeNull();
  });

  it("clears input and report when Clear is clicked", () => {
    render(<ScannerWorkspace />);
    const textarea = screen.getByLabelText(
      /suspicious message content/i
    ) as HTMLTextAreaElement;
    fireEvent.change(textarea, {
      target: { value: "Share your OTP immediately to claim prize" },
    });
    fireEvent.click(screen.getByRole("button", { name: /analyze message/i }));
    expect(
      screen.getByRole("heading", { name: /detected warning signs/i })
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /clear/i }));
    expect(textarea.value).toBe("");
    expect(
      screen.queryByRole("heading", { name: /detected warning signs/i })
    ).not.toBeInTheDocument();
  });
});
