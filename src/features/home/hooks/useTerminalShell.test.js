import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { renderHook, act } from "@testing-library/preact";
import { useTerminalShell } from "./useTerminalShell";

describe("useTerminalShell", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.spyOn(console, "log").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("escalates to root mode on the 5th brand click", () => {
    const { result } = renderHook(() => useTerminalShell());

    for (let i = 0; i < 4; i++) {
      act(() => result.current.handleBrandClick());
      expect(result.current.isSudo).toBe(false);
    }

    act(() => result.current.handleBrandClick());
    expect(result.current.isSudo).toBe(true);
    expect(result.current.sudoHint).toBe("");
  });

  it("resets the sudoHint dismiss timer on repeated brand clicks in root mode", () => {
    const { result } = renderHook(() => useTerminalShell());
    for (let i = 0; i < 5; i++) {
      act(() => result.current.handleBrandClick());
    }

    act(() => result.current.handleBrandClick());
    expect(result.current.sudoHint).toContain("Root active");

    act(() => vi.advanceTimersByTime(2000));
    act(() => result.current.handleBrandClick());

    // First timer (at 2500ms) must have been cancelled
    act(() => vi.advanceTimersByTime(600));
    expect(result.current.sudoHint).toContain("Root active");

    // Second timer expires after 2500ms from second click
    act(() => vi.advanceTimersByTime(2000));
    expect(result.current.sudoHint).toBe("");
  });

  it("executes commands, supports clear, and cancels pending command on exit", () => {
    const { result } = renderHook(() => useTerminalShell());

    act(() => result.current.executeCommand("whoami"));
    expect(result.current.isExecuting).toBe(true);

    act(() => vi.advanceTimersByTime(450));
    expect(result.current.isExecuting).toBe(false);
    expect(result.current.rootOutput).toContain("root (uid=0 gid=0)");

    act(() => result.current.executeCommand("clear"));
    expect(result.current.rootOutput).toBe("");

    // Exiting while a command is mid-flight cancels its timer
    act(() => result.current.executeCommand("help"));
    expect(result.current.isExecuting).toBe(true);
    act(() => result.current.handleExitSudo());
    act(() => vi.advanceTimersByTime(500));

    expect(result.current.isSudo).toBe(false);
    expect(result.current.isExecuting).toBe(false);
    expect(result.current.rootOutput).toBe("");
  });
});
