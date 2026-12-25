import { describe, it, expect, afterEach, vi } from "vitest";
import { render, cleanup } from "@testing-library/preact";
import ErrorBoundary from "./ErrorBoundary";

const Crasher = () => {
  throw new Error("boom");
};

describe("ErrorBoundary", () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("renders children when no error occurs", () => {
    const { getByText } = render(
      <ErrorBoundary>
        <div>all good</div>
      </ErrorBoundary>
    );
    expect(getByText("all good")).toBeTruthy();
  });

  it("catches render errors and renders the 500 fallback alert", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const { getByRole, getByText } = render(
      <ErrorBoundary>
        <Crasher />
      </ErrorBoundary>
    );

    expect(getByRole("alert")).toBeTruthy();
    expect(getByText("500: System Error")).toBeTruthy();
  });
});
