import { describe, test, expect, vi, afterEach, beforeEach } from "vitest";
import { isUserAdmin } from "../api/isUserAdmin";

describe("isUserAdmin functionality", () => {
  const mockFetch = vi.fn();

  beforeEach(() => {
    vi.stubGlobal("fetch", mockFetch);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.clearAllMocks();
  });

  test("returns true if user is admin", async () => {
    mockFetch.mockResolvedValue({
      ok: true,
      json: async () => ({
        data: {
          user: { isAdmin: true },
        },
      }),
    });

    const adminStatus = await isUserAdmin("mockAccessToken");
    expect(adminStatus).toBe(true);
  });

  test("returns false is user is not an admin", async () => {
    mockFetch.mockResolvedValue({
      ok: true,
      json: async () => ({
        data: {
          user: { isAdmin: false },
        },
      }),
    });

    const adminStatus = await isUserAdmin("mockAccessToken");
    expect(adminStatus).toBe(false);
  });
});
