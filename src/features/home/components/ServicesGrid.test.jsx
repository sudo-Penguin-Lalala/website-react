import { describe, it, expect, afterEach, vi } from "vitest";
import { render, fireEvent, cleanup, act } from "@testing-library/preact";
import ServicesGrid from "./ServicesGrid";

describe("ServicesGrid", () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("renders all 6 service cards and updates copy button on clipboard resolve", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });

    const { getByRole, getByText } = render(<ServicesGrid isSudo={false} />);
    expect(getByText("NetCheck")).toBeTruthy();
    expect(getByText("Steam")).toBeTruthy();
    expect(getByText("MeTube")).toBeTruthy();
    expect(getByText("GitHub")).toBeTruthy();
    expect(getByText("Discord")).toBeTruthy();
    expect(getByText("Email")).toBeTruthy();

    const copyBtn = getByRole("button", { name: /Copy Discord username/i });
    await act(async () => {
      fireEvent.click(copyBtn);
      await Promise.resolve();
    });

    expect(writeText).toHaveBeenCalledWith("nnt2589");
    expect(copyBtn.textContent).toBe("✓ copied");
  });

  it("falls back to execCommand when navigator.clipboard is unavailable (HTTP LAN)", async () => {
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: undefined,
    });
    const execMock = vi.fn().mockReturnValue(true);
    document.execCommand = execMock;

    const { getByRole } = render(<ServicesGrid isSudo={false} />);
    const copyBtn = getByRole("button", { name: /Copy email address/i });

    await act(async () => {
      fireEvent.click(copyBtn);
      await Promise.resolve();
    });

    expect(execMock).toHaveBeenCalledWith("copy");
    expect(copyBtn.textContent).toBe("✓ copied");
  });

  it("does not throw or leak timers if unmounted while clipboard promise is pending", async () => {
    let resolveCopy;
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: {
        writeText: () =>
          new Promise((resolve) => {
            resolveCopy = resolve;
          }),
      },
    });

    const { getByRole, unmount } = render(<ServicesGrid isSudo={false} />);
    fireEvent.click(getByRole("button", { name: /Copy Discord username/i }));
    unmount();

    await act(async () => {
      resolveCopy();
      await Promise.resolve();
    });
  });
});
